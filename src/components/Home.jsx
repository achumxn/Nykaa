import React from 'react'
import Navbar from './Navbar';
import Banner from './Banner';
import Carousal from './Carousel';
import Deals from './Deals';
import GlobalStore from './GlobalStore';
import LuxeEdit from './LuxeEdit';
import Spotlight from './Spotlight';
import HiddenGem from './HiddenGem';
import Stores from './Stores';
import Ribbon from './Ribbon';
import PageFooter from './PageFooter';

const Home = () => {
    return (
        <>
            <Navbar />
            <Banner />
            <Carousal />
            <Deals />
            <GlobalStore />
            <LuxeEdit />
            <Spotlight />
            <HiddenGem />
            <Stores />
            <Ribbon />
            <PageFooter />
        </>
    )
}

export default Home
