import Navbar from '@/components/shared/Navbar';
import React from 'react';

const WithCommonLayout = ({children}: { children: React.ReactNode }) => {
    return (
        <div>
        <Navbar ></Navbar>
            {children}

        </div>
    );
};

export default WithCommonLayout;