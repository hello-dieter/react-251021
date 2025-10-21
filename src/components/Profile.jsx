import React from 'react'
import people1 from "../assets/people1.webp";
import './Profile.css'
import Badge from './Badge';

export default function Profile() {
    let name = "james kim";
    let job = "프론트엔드 개발자"
  return (
    <div className="wrap">
        <section className="box">
            <Badge />
            <img src={people1} alt="James Kim의 사진" />
            <h3>{name}</h3>
            <p>{job}</p>
        </section>
    </div>
  )
}
