type Props = { children: React.ReactNode; className?: string };

export default function BookButton({ children, className = "btn btn-primary" }: Props) {
  return (
    <a
      href="https://jason-dana.clientsecure.me"
      className={className}
      data-spwidget-scope-id="1d4da4ae-8aaa-4f09-a58b-5e8efd6ba31e"
      data-spwidget-scope-uri="jason-dana"
      data-spwidget-application-id="7c72cb9f9a9b913654bb89d6c7b4e71a77911b30192051da35384b4d0c6d505b"
      data-spwidget-type="OAR"
      data-spwidget-scope-global=""
      data-spwidget-autobind=""
    >
      {children}
    </a>
  );
}
