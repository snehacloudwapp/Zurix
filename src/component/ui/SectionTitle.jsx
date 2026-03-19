const SectionTitle = ({ as = "h2", variant ="section-title", children }) => {
    const Tag = as;
    return <Tag className={variant}>{children}</Tag>;
};

export default SectionTitle;
