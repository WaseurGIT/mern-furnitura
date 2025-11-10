import React from 'react';
import Banner from '../Banner/Banner';
import AboutSection from '../AboutSection/AboutSection';
import Summary from '../Summary/Summary';
import BestSell from '../BestSell/BestSell';
import LatestCollection from '../LatestCollection/LatestCollection';
import GetInTouch from '../GetInTouch/GetInTouch';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <AboutSection></AboutSection>
            <Summary></Summary>
            <BestSell></BestSell>
            <LatestCollection></LatestCollection>
            <GetInTouch></GetInTouch>
        </div>
    );
};

export default Home;