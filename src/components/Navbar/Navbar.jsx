import Link from 'next/link';
import React from 'react';

const Navbar = () => {
    return (
        <div>
            <div>
                <ul>
                    <li><Link href="/">Home</Link></li>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;