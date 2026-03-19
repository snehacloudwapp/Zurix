import React from 'react'
import { Children } from 'react'

const FeatureCard = ({ icon, variant, title, children }) => {
    return (
        <>
            <div className={`${variant}-card`}>
                <div className={`${variant}-icon`}>
                    {icon}
                </div>
                <div className={`${variant}-content`}>
                    <h3>{title}</h3>
                    <p>{children}</p>
                </div>
            </div >
        </>
    )
}

export default FeatureCard;