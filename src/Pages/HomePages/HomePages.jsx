import React from 'react'
import Hero from '../../Components/Hero/Hero';
import Main from '../../Components/Main/Main';
import Work from '../../Components/Work/Work';
import Features from '../../Components/Features/Features';
import Benefit from '../../Components/Benefit/Benefit';
import CertificateSection from "../../Components/CertificateSection/CertificateSection";
import TeamSection from '../../Components/TeamSection/TeamSection';
const HomePages = () => {
  return (
    <div>
         <Hero/>
         <Main/>
         <Features/>
         <Benefit/>
         <Work/>
         <CertificateSection/>
         <TeamSection/>
    </div>
  )
}

export default HomePages
