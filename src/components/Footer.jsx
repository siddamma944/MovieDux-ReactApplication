import React from 'react';
import '../App.css';
export default function Footer(){
    // i want to display the current year in the footer
    const currentYear=new Date().getFullYear();
    return (
       <footer className="footer">
        <p className="footer-text">
            &copy; {currentYear} Moviedux. All rights reserved.
        </p>
       </footer>
        

    );

}