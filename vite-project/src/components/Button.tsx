// interface Props {
//   children: string;
//   color?: string;
//   onClick: () => void;
// }

// function Button({ children, onClick, color = "success" }: Props) {
//   return (
//     <button onClick={onClick} className={"btn btn-" + color}>
//       {children}
//     </button>
//   );
// }

interface Props {
  children: string;
  onClick: () => void;
}

function Button({ children, onClick }: Props) {
  return (
    <button onClick={onClick} className="btn btn-primary">
      {children}
    </button>
  );
}

export default Button;
