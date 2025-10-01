import React from "react";
import { assets } from "../assets/assets";
import { ServicesData } from "../mockData/Services";
import ServicesTable from "../Components/ServicesTable";
import Banner from "../Components/Banner";
import CTA from "../Components/CTA";

const Services = () => {

  const targetClient = [
    {
      name: 'a',
      desc: 'Corporates (including Start-Up’s, Newly Incorporated companies, Family Owned Businesses and Mid-sized companies).'
    },
    {
      name: 'b',
      desc: 'Individuals (including High Net worth Individuals, Expatriates, Local  Residents and Non- Residents).'
    },
    {
      name: 'c',
      desc: 'Corporate involved in the Export-Import & Domestic Businesses (including  Exporters, Importers, Traders and Contractors).'
    },
  ]

  return (
    <>

      <Banner img={assets.heroBg} />

      <div className="servicePage">
        <div className="title">
          <h1>service offerings</h1>
          <div></div>
        </div>

        {ServicesData.map((service, index) => (
          <div>
            <div className="topCard" key={index}>
              <div className="top">
                <h1>{service.title}</h1>
                <img src={assets.service1} alt="" />
              </div>
              <div className="bottom">
                <p>{service.description}</p>
              </div>
            </div>

            <div className="bottomCard">
              <h1 className="title">Our Advisory Coverage</h1>

              {service.servicesList.map((list, i) => (
                <div className="listPoints" key={index}>
                  <h1>{list.name}</h1>
                  <p>{list.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="topCard">
          <div className="top">
            <h1>Discretionary Portfolio Management</h1>
            <img src={assets.service1} alt="" />
          </div>
          <div className="bottom">
            <p>
              Entrust us to actively manage your investment portfolio, with full
              alignment to your goals, risk appetite, and timeline. We make
              investment decisions your behalf, so you can focus on what matters
              most
            </p>
          </div>
        </div>

        <div className="bottomCard">
          <h1 className="title">Our Advisory Coverage</h1>

          <div className="listPoints">
            <h1>Global Listed Securities</h1>
            <p>
              Strategic advice on shares, ETFs and REITs across major Markets
            </p>
          </div>
          <div className="listPoints">
            <h1>Liquidity and Money Markets</h1>
            <p>Advisory on secure, short term investment options</p>
          </div>
          <div className="listPoints">
            <h1>Global Listed Securities</h1>
            <p>
              Strategic advice on shares, ETFs and REITs across major Markets
            </p>
          </div>
          <div className="listPoints">
            <h1>Global Listed Securities</h1>
            <p>
              Strategic advice on shares, ETFs and REITs across major Markets
            </p>
          </div>
        </div>

        <div className="title">
          <h1>INVESMENT SOLUTION TAILORED TO PROFILE</h1>
          <div></div>
        </div>

        <ServicesTable />
      </div>

      <div className="marketResearch">
        <div className="marketResearchCard">
          <div className="marketTop">
            <div></div>
            <h1>Market Research</h1>
          </div>
          <p>
            The Company is committed to leveraging cutting-edge technology and
            industry leading software to uphold the highest standards of
            service. The team of investment professionals adopts a comprehensive
            approach to conduct thorough market research, ensuring informed
            investment decisions for the clients.
          </p>
        </div>
      </div>

      <div className="targetClientContainer">
        <img src={assets.TargetClientBG} alt="" className="targetBG" />
        <div className="tragetContent">
          <div className="left">
            <img src={assets.TargetClient} alt="" />
          </div>
          <div className="right">
            <div className="top">
              <div className="left"></div>
              <h1>TARGET CLIENTS SEGMENTS</h1>
            </div>

            <div className="bottom"> 
              {targetClient.map((target, index) => (
                <div key={index} className="targetPoints">
                  <h1>{target.name}.</h1>
                  <p>{target.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      <CTA />

    </>
  );
};

export default Services;
