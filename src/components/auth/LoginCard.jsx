import { Link } from "react-router-dom";

function LoginCard({
  title = "Welcome back!",
  subtitle = "Log in to continue",
  children,
  footer = <Link to="/registration">New here? Create an account</Link>,
}) {
  return (
    <section className="w-full max-w-sm rounded-2xl bg-[#749499] p-4 text-white shadow-lg sm:max-w-md sm:p-6 md:p-8">
      <div className="pt-6">
        <header className="space-y-1 text-center">
          <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
          {subtitle ? (
            <p className="text-sm sm:text-base text-muted-foreground">
              {subtitle}
            </p>
          ) : null}
        </header>
        <div className="mt-5">{children}</div>
        {footer ? (
          <footer className="mt-5 text-center text-sm underline">
            {footer}
          </footer>
        ) : null}
      </div>
    </section>
  );
}

export default LoginCard;
