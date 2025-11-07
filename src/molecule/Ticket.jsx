const Ticket = () => {
  return (
    <div className="mt-[200px] mx-auto w-[800px] rounded-2xl overflow-hidden shadow-xl animate__animated animate__fadeInRight ">
      <div className="py-[50px] bg-red-600 text-white p-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold">E-Commerce Platform</h2>
        <span className="bg-red-700 px-3 py-1 rounded-lg text-sm">2024</span>
      </div>
      <div className="relative h-2 bg-yellow-100">
        <div className="absolute top-[-6px] left-0 w-full h-[12px] bg-[radial-gradient(circle,_transparent_4px,_#FEF3C7_4px)] bg-[length:12px_12px]"></div>
      </div>
      <div className="bg-[#FEF3C7] p-8">
        <div className="flex justify-between mb-6 py-[30px]">
          <div>
            <p className="font-semibold text-gray-700">제작 연도</p>
            <p>2024</p>
          </div>
          <div>
            <p className="font-semibold text-gray-700">제작 기간</p>
            <p>3개월</p>
          </div>
          <div>
            <p className="font-semibold text-gray-700">역할</p>
            <p>풀스택 개발자</p>
          </div>
        </div>

        <span className="bg-red-600 text-white text-sm px-3 py-1 rounded-md">
          풀스택 개발
        </span>

        <p className="mt-4 text-gray-800 leading-relaxed py-[30px]">
          React와 Node.js를 사용한 완전한 기능의 전자상거래 플랫폼입니다. 실시간
          재고 관리, 결제 시스템 통합, 사용자 인증 및 관리자 대시보드를
          포함합니다.
        </p>

        <div className="mt-6">
          <h3 className="font-semibold mb-2 py-[20px]">사용 기술</h3>
          <div className="flex gap-2 flex-wrap">
            {["React", "Node.js", "MongoDB", "Express", "Stripe"].map(
              (tech) => (
                <span
                  key={tech}
                  className="bg-gray-900 text-white px-3 py-1 rounded-md text-sm"
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold mb-2 py-[30px]">주요 장면</h3>
          <ul className="space-y-1 text-gray-800 py-[30px] ">
            <li>🔸 반응형 디자인으로 모든 디바이스 지원</li>
            <li>🔸 실시간 장바구니 및 위시리스트 기능</li>
            <li>🔸 Stripe 결제 시스템 통합</li>
            <li>🔸 JWT 기반 사용자 인증</li>
            <li>🔸 관리자 대시보드 및 제품 관리</li>
          </ul>
        </div>

        <div className="mt-10">
          <div className="flex items-end justify-center w-full h-[50px]">
            {[
              2, 1, 2, 1, 2, 1, 1, 1, 2, 1, 2, 1, 3, 1, 2, 1, 1, 2, 3, 2, 1, 3,
              2, 1, 2, 2, 1, 1, 2, 1, 2, 2, 2, 1, 1, 1, 2, 3, 2, 1, 1, 1, 2, 2,
              3, 1, 1, 2, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 2, 1, 2, 1, 1, 1, 2,
            ].map((w, i) => (
              <div
                key={i}
                className="bg-[#111] h-[80px] mx-[1px]"
                style={{
                  flexGrow: w,
                }}
              ></div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-600 mt-2">
            PROJECT ID: 00000001
          </p>
        </div>
      </div>
    </div>
  );
};

export default Ticket;
