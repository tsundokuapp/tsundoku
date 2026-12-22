import { fireEvent, render, screen } from '@testing-library/react';

import { useAuthStore } from '@/core/auth/stores/useAuthStore';

import { HeaderButtonLogin } from './HeaderButtonLogin';

const push = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
  usePathname: () => '/',
}));

jest.mock('@/shared/contexts/ToasterContext', () => ({
  useToaster: () => ({ toaster: jest.fn() }),
}));

describe('<HeaderButtonLogin />', () => {
  beforeEach(() => {
    push.mockClear();
    useAuthStore.setState({
      username: null,
      position: null,
      isPending: false,
    });
  });

  it.each(['solid', 'ghost'] as const)(
    'mostra o texto na variante %s e leva para o login',
    (variant) => {
      render(<HeaderButtonLogin variant={variant} loggedOutLabel="Login" />);

      fireEvent.click(screen.getByRole('button', { name: 'Login' }));

      expect(push).toHaveBeenCalledWith('/login');
    },
  );

  it.each(['solid', 'ghost'] as const)(
    'fica compacto na variante %s quando não recebe texto',
    (variant) => {
      render(<HeaderButtonLogin variant={variant} />);

      const button = screen.getByRole('button');
      expect(button).toHaveTextContent('');
      expect(button).toHaveClass('w-10');
    },
  );

  it('usa as cores do tema, sem gradiente', () => {
    render(<HeaderButtonLogin loggedOutLabel="Login" />);

    const button = screen.getByRole('button', { name: 'Login' });
    expect(button).toHaveClass('bg-appButtonBackground', 'text-appButtonText');
    expect(button.className).not.toContain('gradient');
  });

  it('troca o texto pelo spinner enquanto a sessão carrega', () => {
    useAuthStore.setState({ isPending: true });
    const { container } = render(<HeaderButtonLogin loggedOutLabel="Login" />);

    expect(screen.queryByText('Login')).not.toBeInTheDocument();
    expect(container.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('mostra os dados do usuário logado, com ou sem texto de login', () => {
    useAuthStore.setState({ username: 'maria', position: 'Leitor' });
    const { rerender } = render(
      <HeaderButtonLogin loggedView="user-info" loggedOutLabel="Login" />,
    );
    expect(screen.getByText('maria')).toBeInTheDocument();
    expect(screen.queryByText('Login')).not.toBeInTheDocument();

    rerender(<HeaderButtonLogin loggedView="user-info" />);
    expect(screen.getByText('maria')).toBeInTheDocument();
  });
});
