import React from 'react'

const HeroTitle = ({ as = "h1", variant = "hero-title", children }) => {
    const Tag = as;
    return (
        <>
            <Tag className={variant}>{children}</Tag>

        </>
    )
}

export default HeroTitle;