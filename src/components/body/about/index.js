import React from 'react'
import "../about/about.css"

function About() {
    return (
        <div className="about">
            <div className="container">
                <div className="picture">
                    <img src={require('../../../images/profile_picture.jpg').default} className="profile_picture" alt="Profile_Picture"/>
                </div>
                <div className="info">
                    <span className="greeting">Nice to meet you!</span>
                    <br/>
                    <br/>I'm an accoutant. I love learning new programming languages during my free time. 
                    <br/>
                    <br/>experimenting in the kitchen and occasionally heading out for a bit of fishing.
                    <br/>
                    <br/>I'm also a Manchester United supporter — unfortunately, 
                        supporting them comes with its fair share of heartbreak!
                </div>
            </div>
        </div>
    )
}

export default About
