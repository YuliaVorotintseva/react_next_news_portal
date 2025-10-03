export const LogoIcon = ({ size }: { size: "small" | "large" }) => (
  <svg
    width={size === "small" ? "25" : "40"}
    height={size === "small" ? "25" : "40"}
    viewBox="0 0 25 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M13.168 24.6154L24.2028 0H20.1374L9.1026 24.6154H13.168Z"
      fill="#5C3BFE"
    />
    <path
      d="M4.00975 24.6154L14.8933 0H10.8836L0 24.6154H4.00975Z"
      fill="#5C3BFE"
    />
  </svg>
);
