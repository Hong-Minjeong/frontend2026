import React, { useContext, useState } from 'react'
import "../css/Question.css"
import axios from 'axios';
import { useNavigate } from 'react-router';
import QuestionList from './QuestionList';
import { AlterContext } from '../AlterContext';

function Question() {

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    content: ''
  })
  const [agree, setAgree] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    // 새고 방지
    e.preventDefault();

    // 동의 확인
    if (!agree) {
      alert('개인정보처리방침에 동의해주세요');
      return;
    }

    // 백엔드 서버에 데이터 입력요청 처리(비동기)
    axios.post(`https://port-0-hanatour-back-my70aku36714af30.sel3.cloudtype.app/api/question`, formData)
      .then(() => {
        alert('문의사항이 접수되었습니다.');
        setFormData({
          name: '',
          phone: '',
          email: '',
          content: ''
        });
        navigate('/api/question');
      })
      .catch(
        err => {
          console.log(err);
          console.log('오류');
        })
  }

  return (
    <>
      <section className='qna_back'>
        <h2>Question</h2>
        <form className='qna_from' onSubmit={handleSubmit}>

          <div className='qna'>
            <h3>정성을 다해 답변을 해드리겠습니다</h3>
            <div>
              <div className='left_form'>
                <p>
                  <label htmlFor="name">성함</label>
                  <input type="text" id='name' name='name' placeholder='성함을 입력해주세요.' value={formData.name} onChange={handleChange} required />
                </p>
                <p>
                  <label htmlFor="phone">전화번호</label>
                  <input type="number" id='phone' name='phone' placeholder='예) 01012345678' value={formData.phone} onChange={handleChange} required />
                </p>
                <p>
                  <label htmlFor="email">이메일</label>
                  <input type="email" id='email' name='email' placeholder='이메일 주소를 입력해주세요.' value={formData.email} onChange={handleChange} required />
                </p>
              </div>

              <div className='right_form'>
                <p>
                  <label htmlFor="content">내용</label>
                  <textarea cols="30" rows="10" name="content" id="" placeholder='문의 내용을 입력하세요' value={formData.content} onChange={handleChange} required>
                  </textarea>
                </p>
              </div>
            </div>
            {/* 체크박스와 전송버튼 */}
            <div className='agree'>
              <input type="checkbox" id='agree' checked={agree} onChange={(e) => setAgree(e.target.checked)} />
              <label htmlFor="agree">개인정보처리방침에 동의합니다.</label>

              <button type='submit'>SEND</button>
            </div>
          </div>
        </form>

      </section>
      <section><QuestionList /></section></>

  )
}

export default Question