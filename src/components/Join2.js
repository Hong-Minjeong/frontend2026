import React, { useState, useContext } from 'react';
import { AlterContext } from '../AlterContext';
import axios from 'axios';
import { useNavigate } from 'react-router';

function Join2() {
    const { refreshCounts } = useContext(AlterContext);
  const [form, setForm] = useState({
    username: '',
    password: '',
    password2: '',
    email: '',
    tel: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

    setError('');
    setSuccess('');

  }

  const handleSubmit = async e => {
    e.preventDefault();

    // 백엔드로 보내기 전 비밀번호 1과 2가 같은지 유효성 검사 확인
    if (form.password !== form.password2) {
      setError('비밀번호가 일치하지 않습니다. 다시 확인하세요');
      return;
    }

    // 백엔드 서버에 post 방식으로 데이터값을 전달
    try {
      await axios.post('https://port-0-backend2026-my6r123ff69aa46b.sel3.cloudtype.app/register2', {
        username: form.username,
        password: form.password,
        tel: form.tel,
        email: form.email
      });

      setSuccess('회원가입이 완료되었습니다.');
      setError('');
      setForm({
        username: '',
        password: '',
        password2: '',
        email: '',
        tel: '',
      });
      refreshCounts();
      //회원가입 성공시 해당페이지(로그인)로 이동하기
      //navigate('/login2');
    } catch (error) {
      console.log(error.response?.data);
      setError('회원가입 실패: 아이디가 이미 존재하거나 서버 오류입니다.');
    }
  }

  const onSubmitReset = (e) => {
    e.preventDefault();
    setForm({
      username: '',
      password: '',
      password2: '',
      email: '',
      tel: '',
    });
  }

  return (
    <section>
      <h2 className='title2'>회원가입2</h2>
      <form name='' className='login_container' onSubmit={handleSubmit}>
        <p className='input_cont'>
          <label htmlFor="username">아이디 : </label>
          <input type="text" name="username" id="username" placeholder='아이디를 입력하세요.' className='regi_input' onChange={handleChange} value={form.username} />
        </p>
        <p className='input_cont'>
          <label htmlFor="password">패스워드 : </label>
          <input type="password" name="password" id="password" placeholder='패스워드를 입력하세요.' className='regi_input' onChange={handleChange} value={form.password} />
        </p>
        <p className='input_cont'>
          <label htmlFor="password2">패스워드 확인 : </label>
          <input type="password" name="password2" id="password2" placeholder='패스워드를 입력하세요.' className='regi_input' onChange={handleChange} value={form.password2} />
        </p>
        <p className='input_cont'>
          <label htmlFor="tel">연락처 : </label>
          <input type="tel" name="tel" id="tel" placeholder='010-1234-5678' className='regi_input' onChange={handleChange} value={form.tel} />
        </p>
        <p className='input_cont'>
          <label htmlFor="email">이메일 주소 : </label>
          <input type="email" name="email" id="email" placeholder='00000@gmail.com' className='regi_input' onChange={handleChange} value={form.email} />
        </p>
        <p>
          <input type="submit" className='btn login_btn' value='회원가입' />
          <input type="reset" className='btn login_btn' value='가입취소' onClick={onSubmitReset} />
        </p>
        {error && <p style={{ color: '#f00' }}>{error}</p>}
        {success && <p style={{ color: '#00f' }}>{success}</p>}
      </form>
    </section>
  )
}

export default Join2
