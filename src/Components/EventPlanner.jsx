import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>
            <section className="discription">
                <p>
                    Plan and organize your events effortlessly with event planner. From
                    birthdays to corporate meetings, we got you covered.
                </p>
                <button className="get-started-button">Get Started</button>
            </section>
            <section className="event_categories">
                <ul>
                    <h2>Social Events</h2>
                    <li>Birthday Parties</li>
                    <li>Anniversary Celebrations</li>
                    <li>Wedding Receptions</li>
                    <li>Baby Shower</li>
                    <li>Graduation Parties</li>
                    <li>Family Reunions</li>
                </ul>
                <ul>
                    <h2>Entertainment Event Types</h2>
                    <li>Concerts</li>
                    <li>Music Festival</li>
                    <li>Film Screenings</li>
                    <li>Comedy Shows</li>
                    <li>Art Exhibition</li>
                    <li>Cultural Events</li>
                </ul>
                <ul>
                    <h2>Community Events:</h2>
                    <li>Fundraising Events</li>
                    <li>Charity Galas</li>
                    <li>Volunteer Drives</li>
                    <li>Neighborhood Block Parties</li>
                    <li>Community Festivals</li>
                    <li>Cultural Celebrations</li>
                </ul>
            </section>
            <section className="features">
                <h2>Features</h2>
                <ul>
                    <li>Easy Event Creation And Management</li>
                    <li>Customizable Event Templates</li>
                    <li>Guest List Management</li>
                    <li>Real-Time Collaboration</li>
                    <li>Reminders And Notification</li>
                </ul>
            </section>
            <section className="testimonals">
                <h2>Testimonials</h2>
                <div className="testimonials">
                    <p>"Event Planner Made Organizing My Wedding A Breeze. Highly Recommended!"</p>
                    <p className="author">- Emily Johnson</p>
                </div>
            </section>
            <section className="contact">
                <h2>Contact Us</h2>
                <form>
                    <input type="text" placeholder="Name"/>
                    <input type="text" placeholder="Email"/>
                    <textarea placeholder="Message"></textarea>
                    <button className="submit-button">Send</button>
                </form>
            </section>
        </div>
    );
};

export default EventPlanner;