import './App.css'
import Profile from './components/Profile'
import people1 from "./assets/people1.webp";
import people2 from "./assets/people2.webp";
import people3 from "./assets/people3.png";
import JsxTest from './JsxTest';
import Jsxtest2 from './Jsxtest2';

function App() {
  let name1 = "James Kim";
  let name2 = "Anna Jin";
  return (
    <>
      <Jsxtest2 />
      <JsxTest />
      <section className="profile-box">
        <Profile />
        <Profile />
        <Profile />
      </section>
      <br />
      <section className="testmonial">
        <article className='item'>
          <img src={people1} alt="제임스킴의 사진" />
          <div className="textbox">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia qui repellat nobis impedit illo nesciunt dolorum voluptatum necessitatibus cumque eum rerum libero sit, debitis autem assumenda reiciendis doloremque minus unde.</p>
            <p><span>{name1}</span>/Google</p>
          </div>
        </article>
        <article className='item'>
          <img src={people2} alt="제임스킴의 사진" />
          <div className="textbox">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia qui repellat nobis impedit illo nesciunt dolorum voluptatum necessitatibus cumque eum rerum libero sit, debitis autem assumenda reiciendis doloremque minus unde.</p>
            <p><span>{name2}</span>/Samsung</p>
          </div>
        </article>
        <article className='item'>
          <img src={people3} alt="제임스킴의 사진" />
          <div className="textbox">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia qui repellat nobis impedit illo nesciunt dolorum voluptatum necessitatibus cumque eum rerum libero sit, debitis autem assumenda reiciendis doloremque minus unde.</p>
            <p><span>{name2}</span>/Samsung</p>
          </div>
        </article>
      </section>
    </>
  )
}

export default App
