function Button({ name, type = "button", children, ...props }) {
  return (
    <button type={type} {...props}>
      {children ?? name}
    </button>
  );
}

export default Button;
