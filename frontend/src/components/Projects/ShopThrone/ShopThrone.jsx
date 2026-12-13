import "./shopthrone.css";
import s1 from "/shopthrone/dash2.png";
import s2 from "/shopthrone/landing2.png";
import s3 from "/shopthrone/prices.png";
import s4 from "/shopthrone/identify.png";
import s5 from "/shopthrone/profile1.png";
import s6 from "/shopthrone/admin.png";
import s7 from "/shopthrone/settings.png";
/* Image slot: plain <img> when src is set, grey box when empty. */
function Shot({ alt, src = "", className = "" }) {
  return src ? (
    <img className={`st-shot ${className}`} alt={alt} src={src} />
  ) : (
    <div
      className={`st-shot ${className}`}
      role="img"
      aria-label={alt}
      data-label={alt}
    />
  );
}

/* Alternating section wrappers (same names as the reference case study) */
function LightBG({ id, children }) {
  return (
    <section id={id} className="light-bg">
      {children}
    </section>
  );
}

function DarkBG({ id, children }) {
  return (
    <section id={id} className="dark-bg">
      {children}
    </section>
  );
}

/* Two-line title on the left, body on the right */
function HorHeader({ top, bottom, body }) {
  return (
    <div className="container-1200 mb-64">
      <div className="col-8-grid">
        <div className="span-4 case-section-title-cont st-title-pad">
          <h2>{top}</h2>
          <h2>{bottom}</h2>
        </div>
        <div className="span-4">{body && <p>{body}</p>}</div>
      </div>
    </div>
  );
}

/* Grid of h3 + p blocks (no dividers, no stacking) */
function Items({ cols = 2, last = false, children }) {
  return (
    <div className={`container-1200${last ? "" : " mb-64"}`}>
      <div className={`st-items ${cols === 3 ? "col-3-grid" : "col-2-grid"}`}>
        {children}
      </div>
    </div>
  );
}

function Item({ title, children }) {
  return (
    <div className="span-1">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

const stack = [
  { title: "Frontend", items: ["React.js", "Tailwind CSS", "Vite"] },
  { title: "Backend", items: ["Python (Flask/Django)", "Node.js"] },
  { title: "Scraping", items: ["Selenium", "Beautiful Soup", "Playwright"] },
  {
    title: "AI / ML",
    items: ["PyTorch", "Vision Transformer (ViT)", "Hugging Face"],
  },
  { title: "Tools", items: ["Git", "Postman", "Docker"] },
];

export default function ShopThrone() {
  return (
    <div className="shopthrone-case">
      {/* ---------------- HEADER ---------------- */}
      <div className="cs-header">
        <Shot alt="ShopThrone cover image" src={s1} className="cs-cover" />
      </div>

      <div className="case-info col-4-grid container-1200">
        <div className="span-4 mb-32">
          <h1>ShopThrone</h1>
          <h2 className="subtitle">AI-Powered E-Commerce Aggregator</h2>
        </div>

        <div className="span-3">
          <div className="blurb">
            <p>
              Real-time price comparison engine featuring AI-powered visual
              search. Developed as part of the Infosys Springboard Internship.
            </p>
          </div>

          <div className="col-2-grid">
            <div className="span-1">
              <h3>Problem</h3>
              <p>How can we make it easier for customers to check the price of the same product across multiple ecommerce sites to get the best deal available ?</p>
            </div>
            <div className="span-1">
              <h3>Outcome</h3>
              <p>
                Users can upload a product image and find purchase links across multiple platforms with 90% accuracy, with data retrieval latency reduced
                by 40%.
              </p>
            </div>
          </div>
        </div>

        <div className="tools span-1">
          <div>
            <h3>Role</h3>
            <p>Full Stack Developer</p>
          </div>
          <div>
            <h3>Timeline</h3>
            <p>Sep 2025 - Nov 2025</p>
          </div>
         
        </div>
      </div>

      {/* ---------------- PROBLEM (alt) ---------------- */}
      <DarkBG id="problem">
        <HorHeader
          top="Manual price checking"
          bottom="across multiple platforms"
          body="ShopThrone is an advanced e-commerce aggregator designed to solve the problem of manual price checking across multiple platforms."
        />
        <div className="container-1200">
          <Shot alt="ShopThrone landing page" src={s2} />
        </div>
      </DarkBG>

      {/* ---------------- REAL-TIME AGGREGATION (light) ---------------- */}
      <LightBG id="aggregation">
        <HorHeader
          top="Real-time data"
          bottom="aggregation"
          body="Unlike static aggregators, ShopThrone uses real-time scraping to fetch live data from giants like Amazon and Flipkart, ensuring users always see the current price."
        />

        <Items cols={2}>
          <Item title="Cross-Platform Scraping">
            Utilizes Selenium and Beautiful Soup to scrape pricing and stock
            status from Amazon, Flipkart, Snapdeal, Croma, Reliance Digital, and
            Ajio in real-time.
          </Item>
          <Item title="Performance Optimized">
            Engineered data pipelines that reduced data retrieval latency by
            40%, ensuring a lag-free user experience.
          </Item>
        </Items>

        <div className="container-1200">
          <Shot
            alt="Product comparison page showing prices across platforms"
            src={s3}
          />
        </div>
      </LightBG>

      {/* ---------------- AI VISUAL SEARCH (alt) ---------------- */}
      <DarkBG id="visual-search">
        <HorHeader
          top="AI-powered"
          bottom="visual search"
          body="The standout feature is the AI Visual Search, integrated using a Vision Transformer (ViT) model. This allows users to upload an image of a product (e.g., a specific sneaker or gadget) and instantly find purchase links across platforms with 90% accuracy."
        />

        <Items cols={3}>
          <Item title="Vision Transformer (ViT)">
            Integrated a pre-trained ViT model to classify and identify products
            from user-uploaded images.
          </Item>
          <Item title="High Speed">
            Optimized inference time to process images in under 2 seconds.
          </Item>
          <Item title="Accuracy">
            Achieved 90% accuracy in product identification during testing.
          </Item>
        </Items>

        <div className="container-1200">
          <Shot alt="Visual search: uploading a product image and getting matches" src={s4} />
        </div>
      </DarkBG>

      {/* ---------------- DASHBOARDS (light) ---------------- */}
      <LightBG id="dashboards">
        <HorHeader top="Admin and user" bottom="dashboards" />

        <Items cols={2}>
          <Item title="React-Based UI">
            A minimalist, high-performance interface built with React.js and
            Tailwind CSS.
          </Item>
          <Item title="Analytics">
            Comprehensive admin dashboard to visualize search trends, user
            growth, and platform traffic.
          </Item>
        </Items>

        <div className="container-1200">
          <div className="col-3-grid">
            <div className="span-1">
              <Shot alt="User profile page" src={s5} />
            </div>
            <div className="span-1">
              <Shot alt="Admin analytics dashboard with search trends and traffic" src={s6} />
            </div>
            <div className="span-1">
              <Shot alt="Admin settings page" src={s7} />
            </div>
          </div>
        </div>
      </LightBG>

      {/* ---------------- TECH STACK (alt) ---------------- */}
      <LightBG id="tech-stack">
        <div className="container-1200">
          <div className="col-8-grid">
            <div className="span-3 case-section-title-cont st-title-pad">
              <h2>Tech</h2>
              <h2>stack</h2>
            </div>
            <div className="span-5">
              <div className="st-stack col-2-grid">
                {stack.map((group) => (
                  <div className="span-1" key={group.title}>
                    <h3>{group.title}</h3>
                    <div className="st-chips">
                      {group.items.map((item) => (
                        <span className="st-chip" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </LightBG>
    </div>
  );
}