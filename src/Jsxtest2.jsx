import React from 'react'
import './JsxTest2.css'

export default function Jsxtest2() {
    let isLogIn = true;
    let hour = 15;
    // let isHot = false;
    // let isOnline = true;
  return (
    <div>

        {/* <h3>className 속성에도 삼항연산자를 쓸 수 있다,</h3>
        <p>클래스명을 이용한 디자인 변경</p>
        <div className={ isOnline ? "active":"inactive"}></div> */}


        {/* <h4>디자인 삼항연산자</h4>
        <h4 style={{
            background : isHot ? "red" : "blue",
            color : isHot ? "white" : "pink"
        }}>
            { isHot ? "🔥 더워요!" : "❄️ 추워요!"}
        </h4> */}
        <br />
        <h3>jsx의 새로운 문법!</h3>
        <p>기본적으로 return()안에는 html만 작성할 수 있다</p>
        <p>그러나 자바스크립트를 작성해야 될 때는 {}를 이용해서 자바스크립트 코드를 사용할 수 있다.</p>
        {/* {
            isHeader ? <Header /> : <Footer />
            //이런 식으로 컴포넌트 역시 삼항연산자에 추가할 수 있다
        } */}
        {
            isLogIn ? <h2>로그인 성공</h2> : <h2>로그인 실패</h2>
        }
        <h3>{hour<12? "오전이다냥":"오후라냥"}</h3>
    </div>
  )
}
