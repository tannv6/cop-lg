import React from "react";
import { useTranslation } from "react-i18next";
import "../../lib_css/jquery-ui.css";
import "../../lib_css/slick.css";
import "../../lib_css/swiper.min.css";
import "../../styles/style.css";

const PriceSection: React.FC = () => {
  const { t } = useTranslation();
  const descLines = t("priceSection.desc", { returnObjects: true }) as string[];
  const note = t("priceSection.note");

  return (
    <section className="price_sect" id="price">
      <div className="inner">
        <div className="price_title" data-aos="fade-up">
          <h2>{t("priceSection.title")}</h2>
          <p>
            {descLines.map((line, idx) => (
                <React.Fragment key={idx}>
                  {line}
                  <br />
                </React.Fragment>
            ))}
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
          <div className="swiper-container">
            <div className="swiper-wrapper">
              <div className="swiper-slide">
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
              <div className="swiper-slide">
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
              <div className="swiper-slide">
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
            </div>
            <div className="swiper-pagination"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceSection;
