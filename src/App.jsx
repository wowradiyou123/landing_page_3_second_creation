import './App.css'

function App() {
  return (
    <div className="app">
      {/* Snow Animation */}
      <div className="snow-container">
        {Array.from({ length: 50 }).map((_, index) => (
          <div key={index} className="snowflake" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 5}s`
          }}>❄</div>
        ))}
      </div>
      {/* Top Banner */}
      <div className="top-banner">
        <div className="banner-left">
          <span>오늘 밤 12시까지 주문해도 로켓배송은 내일 도착! &gt;</span>
          <div className="banner-image-placeholder"></div>
        </div>
        <div className="banner-right">
          <span>AGE20'S 메가뷰티쇼 빅세일 &gt;</span>
          <div className="banner-image-placeholder"></div>
        </div>
        <button className="close-btn">×</button>
      </div>

      {/* Utility Navigation */}
      <div className="utility-nav">
        <div className="utility-left">
          <a href="#">즐겨찾기</a>
          <a href="#">입점신청 <span>▼</span></a>
        </div>
        <div className="utility-right">
          <a href="#">로그인</a>
          <a href="#">회원가입</a>
          <a href="#">고객센터</a>
          <a href="#">판매자 가입</a>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="main-nav">
        <div className="category-wrapper">
          <button className="category-btn">
            <span className="hamburger">☰</span> 카테고리
          </button>
          <div className="category-dropdown">
            <a href="#" className="category-item">전체</a>
            <a href="#" className="category-item">
              <img src="/ring.jpg" alt="악세사리" className="category-icon" />
              악세사리
            </a>
            <a href="#" className="category-item">
              <img src="/pants.jpg" alt="하의" className="category-icon" />
              하의
            </a>
            <a href="#" className="category-item">
              <img src="/shirts.jpg" alt="상의" className="category-icon" />
              상의
            </a>
            <a href="#" className="category-item">
              <img src="/pajamas.jpg" alt="파자마" className="category-icon" />
              파자마
            </a>
            <a href="#" className="category-item">
              <img src="/outer.jpg" alt="아우터" className="category-icon" />
              아우터
            </a>
            <a href="#" className="category-item">
              <img src="/bag.jpg" alt="가방" className="category-icon" />
              가방
            </a>
            <a href="#" className="category-item">
              <img src="/skirt.jpg" alt="스커트" className="category-icon" />
              스커트
            </a>
            <a href="#" className="category-item">
              <img src="/one_piece.jpg" alt="원피스" className="category-icon" />
              원피스
            </a>
            <a href="#" className="category-item">
              <img src="/jersey.jpg" alt="트레이닝" className="category-icon" />
              트레이닝
            </a>
            <a href="#" className="category-item">
              <img src="/fasion.jpg" alt="패션소품" className="category-icon" />
              패션소품
            </a>
            <a href="#" className="category-item">
              <img src="/shoes.jpg" alt="신발" className="category-icon" />
              신발
            </a>
            <a href="#" className="category-item">
              <img src="/underwear.jpg" alt="속옷" className="category-icon" />
              속옷
            </a>
            <a href="#" className="category-item">
              <img src="/bikinis.jpg" alt="수영복" className="category-icon" />
              수영복
            </a>
          </div>
        </div>
        <div className="logo">GEUNPANG</div>
        <div className="search-container">
          <div className="search-dropdown-wrapper">
            <select className="search-dropdown">
              <option>전체</option>
              <option>악세사리</option>
              <option>하의</option>
              <option>상의</option>
              <option>파자마</option>
              <option>아우터</option>
              <option>가방</option>
              <option>스커트</option>
              <option>원피스</option>
              <option>트레이닝</option>
              <option>패션소품</option>
              <option>신발</option>
              <option>팬츠</option>
              <option>속옷</option>
              <option>수영복</option>
            </select>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="dropdown-arrow">
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </div>
          <input 
            type="text" 
            className="search-input" 
            placeholder="찾고 싶은 상품을 검색해보세요!"
          />
          <button className="search-btn">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
          </button>
        </div>
        <div className="nav-icons">
          <div className="nav-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
            <span>마이근팡</span>
          </div>
          <div className="nav-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
            <span>장바구니</span>
            <span className="cart-count">0</span>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="quick-links">
        <div className="quick-link">
          <img src="/real_real_netflix_logo.png" alt="근팡플레이" className="quick-link-icon" />
          근팡플레이
        </div>
        <div className="quick-link">
          <img src="/rocket.jpg" alt="로켓배송" className="quick-link-icon" />
          로켓배송
        </div>
        <div className="quick-link">
          <img src="/green_rocket.png" alt="로켓프레시" className="quick-link-icon" />
          로켓프레시
        </div>
        <div className="quick-link">
          <img src="/reset.jpg" alt="다시 구매" className="quick-link-icon" />
          다시 구매
        </div>
        <div className="quick-link">BIZ 근팡비즈</div>
        <div className="quick-link">
          <img src="/purple_rocket.jpg" alt="로켓직구" className="quick-link-icon" />
          로켓직구
        </div>
        <div className="quick-link">
          <img src="/gold_box.jpg" alt="골드박스" className="quick-link-icon" />
          골드박스
        </div>
        <div className="quick-link">
          <img src="/new_thing.jpg" alt="이달의 신상" className="quick-link-icon" />
          이달의 신상
        </div>
        <div className="quick-link">
          <img src="/dealer.jpg" alt="판매자" className="quick-link-icon" />
          판매자
        </div>
      </div>

      {/* Fashion Show Banner */}
      <div className="fashion-show-banner">
        <div className="fashion-show-content">
          <div className="fashion-show-text">Christmas Sale Event</div>
          <button className="fashion-show-button">이벤트 바로가기</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Hero Banner */}
        <div className="hero-banner">
          <div className="grid-container">
            {Array.from({ length: 36 }).map((_, index) => (
              <div key={index} className="box-wrapper">
                <div className="grid-box"></div>
                <div className="box-text">~~~</div>
              </div>
            ))}
          </div>
        </div>

        <div className="content-wrapper">
          {/* Today's Discovery */}
          <div className="discovery-section">
            <h2 className="section-title">
              오늘의 발견 | 오늘 쿠팡이 엄선한 가장 HOT한 상품!
            </h2>
            <div className="product-grid">
              <div className="product-card">
                <div className="product-image"></div>
                <div className="product-info">
                  <div className="product-brand">~~~</div>
                </div>
              </div>
              <div className="product-card">
                <div className="product-image"></div>
                <div className="product-info">
                  <div className="product-brand">~~~</div>
                </div>
              </div>
              <div className="product-card">
                <div className="product-image"></div>
                <div className="product-info">
                  <div className="product-brand">~~~</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="sidebar">
            <h3 className="sidebar-title">
              1등 상품
              <img src="/best_one.jpg" alt="1등" className="sidebar-title-icon" />
            </h3>
            <div className="sidebar-product">
              <div className="sidebar-image"></div>
              <div className="sidebar-rating">★★★★★</div>
              <div className="sidebar-product-name">~~~</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        {/* Top Navigation */}
        <div className="footer-nav">
          <a href="#">회사소개</a>
          <span className="divider">|</span>
          <a href="#">Investor Relations</a>
          <span className="divider">|</span>
          <a href="#">인재채용</a>
          <span className="divider">|</span>
          <a href="#">입점/제휴문의</a>
          <span className="divider">|</span>
          <a href="#">공지사항</a>
          <span className="divider">|</span>
          <a href="#">고객의 소리</a>
          <span className="divider">|</span>
          <a href="#">이용약관</a>
          <span className="divider">|</span>
          <a href="#">개인정보 처리방침</a>
          <span className="divider">|</span>
          <a href="#">정보보호/개인정보보호 인증</a>
          <span className="divider">|</span>
          <a href="#">쿠팡페이 이용약관</a>
          <span className="divider">|</span>
          <a href="#">신뢰관리센터</a>
          <span className="divider">|</span>
          <a href="#">제휴마케팅</a>
          <span className="divider">|</span>
          <a href="#">광고안내</a>
          <div className="global-site">
            <span>Global Site</span>
            <span>▼</span>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="footer-content">
          <div className="footer-column">
            <div className="footer-logo">geunpang</div>
            <div className="company-info">
              <p>상호명 및 호스팅 서비스 제공 : 근팡(주)</p>
              <p>대표이사 : 이석현</p>
              <p>주소 : 서울시 송파구 송파대로 570</p>
              <p>사업자등록번호 : 120-88-00767</p>
              <p>통신판매업신고번호 : 2017-서울송파-0680</p>
              <a href="#" className="business-link">사업자정보 확인 &gt;</a>
            </div>
          </div>

          <div className="footer-column">
            <div className="customer-service">
              <p className="service-title">365고객센터 | 전자금융거래분쟁처리담당</p>
              <p className="phone-number">1577-7011 (유료)</p>
              <p>서울시 송파구 송파대로 570</p>
              <p>help@geunpang.com</p>
            </div>
          </div>

          <div className="footer-column">
            <div className="guarantee-info">
              <p className="guarantee-title">채무지급보증 안내</p>
              <p className="guarantee-text">당사는 고객님이 현금으로 결제한 금액에 대해<br />우리은행과 채무지급보증 계약을 체결하여<br />안전거래를 보장하고 있습니다.</p>
              <a href="#" className="service-link">서비스 가입사실 확인 &gt;</a>
              <div className="certification-logos">
                <div className="cert-logo"></div>
                <div className="cert-logo"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div className="footer-bottom">
          <div className="footer-disclaimer">
            <p>사이버몰 내 판매되는 상품 중에는 근팡에 입점한 개별 판매자가 판매하는 마켓플레이스(오픈마켓) 상품이 포함되어 있습니다.</p>
            <p>마켓플레이스(오픈마켓) 상품의 경우 근팡은 통신판매중개자로서 통신판매의 당사자가 아니며, 상품 주문, 결제 및 배송 등에 관한 책임을 부담하지 않습니다.</p>
            <p>근팡은 소비자 보호와 안전거래를 위해 신뢰관리센터(CM112@geunpang.com)를 운영하고 있으며, 관련 분쟁이 발생할 경우 별도 분쟁처리절차에 의거하여 처리됩니다.</p>
            <p className="copyright">Copyright © Geunpang Corp. 2010-2025 All Rights Reserved.</p>
          </div>
          <div className="social-icons">
            <div className="social-icon"></div>
            <div className="social-icon"></div>
            <div className="social-icon"></div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
