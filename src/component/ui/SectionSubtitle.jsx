import React from 'react'

const SectionSubtitle = ({ as = "p", variant = "section-subtitle", children }) => {
    const Tag = as;
    return (
        <>
            <Tag className={variant}>{children}</Tag>
        </>
    )
}

export default SectionSubtitle;