// 공통 머리말(배너+메뉴)과 꼬리말. 메뉴 이름·전화번호 등은 여기서 한 번만 고치면 모든 페이지에 반영됩니다.
const USER_NAME = '홍길동';
const LOGO = 'https://korea-kca.com/StreamLine/theme/korea-kca/img/kca_logo_pc.webp';

document.getElementById('header').outerHTML = `
<div class="appbar" id="appbar">
  <p><b><em>무료 수강권</em> 100% 발급!</b><small>앱설치 즉시!</small></p>
  <img src="assets/app_char.png" alt="">
  <a class="open" href="#">앱열기</a>
  <button type="button" class="close" aria-label="닫기" onclick="document.getElementById('appbar').remove()">✕</button>
</div>
<div class="topbanner"><div class="wrap">
  <div class="chips"><a href="#">AI 교육</a><a href="#">시니어 교육</a><a href="#">글로벌 교육</a></div>
  <a class="proof" href="#">근거보기</a>
  <h2><em>144만</em> 회원의 선택, 한국자격증협회!</h2>
</div></div>
<header class="gnb"><div class="wrap">
  <button class="hamburger" aria-label="메뉴" onclick="this.closest('.gnb').classList.toggle('open')">☰</button>
  <a class="logo" href="#"><img src="${LOGO}" alt=""><span><b>한국자격증협회</b><small>KOREA CERTIFICATION ASSOCIATION</small></span></a>
  <a class="allmenu" href="#">⠿ 전체 교육과정</a>
  <nav class="menu">
    <a href="#">협회소개</a>
    <a href="#">수강신청<span class="recruit">모집중</span></a>
    <a href="#">시험응시</a>
    <a href="issue.html">자격증 발급</a>
    <a href="#">합격후기</a>
    <a href="#">고객센터</a>
  </nav>
  <div class="right">
    <a class="search" href="#"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>검색</a>
    <span class="user"><i>${USER_NAME[0]}</i>${USER_NAME} 님<span class="cv"></span></span>
    <a class="myclass" href="#">▣ 나의 강의실</a>
  </div>
  <a class="mo-myclass" href="#">나의 강의실</a>
</div></header>`;

document.getElementById('footer').outerHTML = `
<a class="mo-blog" href="#"><img src="assets/blog_icon.png" alt="">공식 블로그 바로가기</a>
<footer class="footer">
  <div class="mo-foot">
    <button type="button" onclick="this.closest('.footer').classList.toggle('expand')"><img src="${LOGO}" alt=""><span><b>한국자격증협회</b><small>KOREA CERTIFICATION ASSOCIATION</small></span><i>⌄</i></button>
    <p>Copyright ⓒ 2026 Korea Certification Association ON<br>PROMOTION OF PRIVATE CERTIFICATION<br>All Rights Reserved</p>
  </div>
  <div class="wrap">
    <div class="top">
      <a class="logo" href="#"><img src="${LOGO}" alt=""><span><b>한국자격증협회</b><small>KOREA CERTIFICATION ASSOCIATION</small></span></a>
      <div class="cols">
        <div><h5>회사소개</h5><ul><li>협회 소개</li><li>협회 조직도</li><li>찾아오시는 길</li></ul></div>
        <div><h5>학습·자격</h5><ul><li>수강신청</li><li>신규 개설 과정</li><li>자격증 발급신청</li><li>자격 진위 확인</li></ul></div>
        <div><h5>고객센터</h5><ul><li>공지사항</li><li>수강관련문의</li><li>자격증배송문의</li><li>입금/결제문의</li><li>단체수강문의</li><li>자주묻는질문</li></ul></div>
        <div class="tel"><h5>교육원 대표번호</h5><b>1600-6735</b><p>평일 09:00~18:00</p><p>주말·공휴일 휴무</p><p>FAX 070-7543-3712</p><p>edu3709@korea-kca.com</p></div>
      </div>
    </div>
    <p class="info"><span>(주)한국자격증협회</span><span>대표이사 민지원</span><span>개인정보관리책임자 이혜진</span><br>
    <span>서울특별시 강남구 테헤란로 410, 15층 04호(대치동, 금강타워)</span><br>
    <span>사업자등록번호 277-86-03464</span><span>통신판매업신고 제2025-서울서초-0084호</span><span>원격평생교육시설 허가번호 2025-강남서초교육지원청 -제원829호-</span></p>
    <p class="copy">Copyright ⓒ 2026 Korea Certification Association ON PROMOTION OF PRIVATE CERTIFICATION All Rights Reserved</p>
    <div class="policy"><div><a href="#">이용약관</a><a href="#">개인정보처리방침</a></div><a class="blog" href="#">blog</a></div>
  </div>
  <div class="awards"><div class="wrap">
    <div><img src="assets/award1.png" alt="">대한민국 교육서비스<br>브랜드대상</div>
    <div><img src="assets/award2.png" alt="">교육서비스<br>브랜드대상</div>
    <div><img src="assets/award3.png" alt="">대한민국<br>소비자만족도 1위</div>
    <div><img src="assets/award4.png" alt="">대한민국<br>우수브랜드대상</div>
    <div><img src="assets/award5.png" alt="">우수브랜드 어워즈<br>본상</div>
    <div><img src="assets/award6.png" alt="">우수브랜드대상<br>종합대상</div>
  </div></div>
</footer>`;
