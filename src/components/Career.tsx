import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Photographer & Cinematographer</h4>
                <h5>Freelance</h5>
              </div>
              <h3>2016</h3>
            </div>
            <p>
              Captured professional portraits, events, and commercial imagery using
              DSLR cameras, completing 100+ shoots with editing in Photoshop and
              Lightroom. Delivered high-quality visuals for diverse clients with
              95% satisfaction. Learned cinematography and video editing as a
              creative pursuit.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Chief Production Officer</h4>
                <h5>Noted (Startup)</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Lead photography and videography production, directing shoots and
              post-production for digital and print media. Managed creative teams
              utilizing mirrorless cameras, drones, and editing tools. Optimized
              budgets and workflows, boosting client engagement by 20%.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Assistant Director of Marketing & Designing</h4>
                <h5>BUAPS (University Club)</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Led photography initiatives for university club events, creating
              visuals for exhibitions and promotional campaigns. Guided members in
              event and mobile photography, building a digital image archive that
              boosted club visibility by 30%.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Video Editor</h4>
                <h5>Bondi Pathshala</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Led innovative art projects including murals and digital designs,
              mentoring students to elevate creative expression. Boosted studio
              engagement by 25% through compelling visual content and
              collaborative creative direction.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Junior Digital Growth Assistant</h4>
                <h5>Vynix Digital</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Contributing to market research, SEO analysis, content strategy, and
              content planning. Gaining hands-on experience in SEO, digital
              marketing, and business growth tasks at a fast-paced digital agency.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
