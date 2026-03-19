
import { Link } from "react-router-dom";
const InfoCard = ({
  icon,
  title,
  description,
  variant = "product",
  headingLevel = "h3", // default h3
  linkText,
  linkTo,
  linkIcon,
  onLinkClick,
}) => {
  const HeadingTag = headingLevel; // dynamically choose h3 or h4

  let CardContent = (
    <div className={`${variant}-card`}>
      <div className={`${variant}-icon`}>{icon}</div>
      <HeadingTag>{title}</HeadingTag>
      <p>{description}</p>

      {linkText && (
        <span className="product-link" onClick={onLinkClick}>
          <span>{linkText}</span>
          {linkIcon && <span className="link-icon">{linkIcon}</span>}
        </span>
      )}
    </div>
  );

  return linkTo ? <Link to={linkTo}>{CardContent}</Link> : CardContent;
};
export default InfoCard;