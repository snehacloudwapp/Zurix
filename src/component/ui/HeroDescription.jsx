import React from 'react'

const HeroDescription = ({ as = "p", variant = "hero-description", children }) => {
    const Tag = as;
    return (
        <>
            <Tag className={variant}>{children}</Tag>
        </>
    )
}

export default HeroDescription