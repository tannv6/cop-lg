import React from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "../../lib_css/jquery-ui.css";
import "../../lib_css/slick.css";
import "../../lib_css/swiper.min.css";
import "../../styles/style.css";

interface PriceCard {
  tag: string;
  info: string;
  price: string;
  features: {
    name: string;
    included: boolean;
  }[];
}

const PriceSection: React.FC = () => {
  const { t } = useTranslation();
  const descLines = t("priceSection.desc", { returnObjects: true }) as {
    line1: string;
    line2: string;
    line3: string;
  };
  const note = t("priceSection.note");

  const priceCards: PriceCard[] = [
    {
      tag: "Basic",
      info: "AI 활용을 위한 필수 요금제",
      price: "₩ 29,700",
      features: [
        { name: "Create 기능", included: true },
        { name: "Edit 기능", included: true },
        { name: "Smart AD 기능", included: true },
        { name: "...", included: true },
        { name: "...", included: false },
        { name: "...", included: false }
      ]
    },
    {
      tag: "Pro",
      info: "전문가를 위한 고급 요금제",
      price: "₩ 49,700",
      features: [
        { name: "Create 기능", included: true },
        { name: "Edit 기능", included: true },
        { name: "Smart AD 기능", included: true },
        { name: "Advanced Analytics", included: true },
        { name: "Priority Support", included: true },
        { name: "...", included: false }
      ]
    },
    {
      tag: "Enterprise",
      info: "기업을 위한 맞춤형 요금제",
      price: "₩ 99,700",
      features: [
        { name: "Create 기능", included: true },
        { name: "Edit 기능", included: true },
        { name: "Smart AD 기능", included: true },
        { name: "Advanced Analytics", included: true },
        { name: "Priority Support", included: true },
        { name: "Custom Integration", included: true }
      ]
    }
  ];

  return (
    <section className="price_sect" id="price">
      <div className="inner">
        <div className="price_title" data-aos="fade-up">
          <h2>{t("priceSection.title")}</h2>
          <p>
            {descLines.line1}
              <br className="only_mo" />
            {descLines.line2}
              <br />
            {descLines.line3}
             <br />
            <span className="price_note">{note}</span>
          </p>
        </div>
        <div className="price_list" data-aos="fade-up">
          <div className="card">
            <div className="top">
              <div className="tag">
                <p>Basic</p>
              </div>
              <div className="info_price">
                <p className="info">AI 활용을 위한 필수 요금제</p>
                <div className="price_num">
                  <span>₩ 29,700</span>
                  <p>
                    ₩ 29,700 <span>/ 월</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="bot">
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>Create 기능</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>Edit 기능</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>Smart AD 기능</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>...</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico"></div>
                <div className="text">
                  <p>...</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico"></div>
                <div className="text">
                  <p>...</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="top">
              <div className="tag">
                <p>Basic</p>
              </div>
              <div className="info_price">
                <p className="info">AI 활용을 위한 필수 요금제</p>
                <div className="price_num">
                  <span>₩ 29,700</span>
                  <p>
                    ₩ 29,700 <span>/ 월</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="bot">
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>Create 기능</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>Edit 기능</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>Smart AD 기능</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>...</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico"></div>
                <div className="text">
                  <p>...</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico"></div>
                <div className="text">
                  <p>...</p>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="top">
              <div className="tag">
                <p>Basic</p>
              </div>
              <div className="info_price">
                <p className="info">AI 활용을 위한 필수 요금제</p>
                <div className="price_num">
                  <span>₩ 29,700</span>
                  <p>
                    ₩ 29,700 <span>/ 월</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="bot">
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>Create 기능</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>Edit 기능</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>Smart AD 기능</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico">
                  <img src="/images/price_check.png" alt="" />
                </div>
                <div className="text">
                  <p>...</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico"></div>
                <div className="text">
                  <p>...</p>
                </div>
              </div>
              <div className="price_check flex__c">
                <div className="ico"></div>
                <div className="text">
                  <p>...</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="price_list_mo">
          <Swiper
            modules={[Pagination]}
            slidesPerView="auto"
            spaceBetween={0}
            centeredSlides={true}
            initialSlide={1}
            pagination={{
              clickable: true,
              el: '.swiper-pagination'
            }}
            className="swiper-container"
          >
            {priceCards.map((card, index) => (
              <SwiperSlide key={index}>
                <div className="card">
                  <div className="top">
                    <div className="tag">
                      <p>{card.tag}</p>
                    </div>
                    <div className="info_price">
                      <p className="info">{card.info}</p>
                      <div className="price_num">
                        <span>{card.price}</span>
                        <p>
                          {card.price} <span>/ 월</span>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bot">
                    {card.features.map((feature, featureIndex) => (
                      <div className="price_check flex__c" key={featureIndex}>
                        <div className="ico">
                          {feature.included && (
                            <img src="/images/price_check.png" alt="" />
                          )}
                        </div>
                        <div className="text">
                          <p>{feature.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="swiper-pagination"></div>
        </div>
      </div>
    </section>
  );
};

export default PriceSection;
