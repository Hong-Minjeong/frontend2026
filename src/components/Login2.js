import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router'
import '../App.css'

function Login2() {
  const [form, setForm] = useState({
    username: '',
    password: ''
  })

  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('https://port-0-hanatour-back-my70aku36714af30.sel3.cloudtype.app/login2', form);

      // 사용자 인증이 끝나면 토큰
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', form.username);
      alert('로그인 성공');

      setForm({
        username: '',
        password: ''
      });

      navigate('/');
    } catch (error) {
      setError('로그인 실패 : 아이디와 패스워드를 다시 확인하세요.');
    }
  }

  return (
    <section>
      <h2>Login2 - 로그인 회원가입 폼 구현</h2>
      <p>회원가입시 '아이디', '패스워드', '이메일 주소','연락처' 까지 추가하여 구현하기</p>

      <form name='' className='login_container' onSubmit={handleSubmit}>
        <p>
          <label htmlFor="username" className='blind'>아이디: </label>
          <input type="text" name="username" id="username" placeholder='아이디' className='logform_input' onChange={handleChange} value={form.username} required/>
        </p>
        <p>
          <label htmlFor="password" className='blind'>패스워드: </label>
          <input type="password" name="password" id="password" placeholder='비밀번호' className='logform_input' onChange={handleChange} value={form.password} required/>
        </p>
        <p>
          <input type="submit" value={'로그인'} className='btn login_btn' />
        </p>
        {error && <p style={{ color: '#f00' }}>{error}</p>}

        <p className='sub_wrap'>
          <Link to='/'>아이디 찾기</Link> &#10072;
          <Link to='/'>비밀번호 찾기</Link> &#10072;
          <Link to='/register2'>회원가입</Link>
        </p>

        <h3 className='ease_login_text'>간편가입</h3>
        <ul className='ease_login_btn'>
          <li>
            <img src={`${process.env.PUBLIC_URL}/images/naver_login.png`} alt="" />
          </li>
          <li>
            <img src={`${process.env.PUBLIC_URL}/images/kakao_login.png`} alt="" />
          </li>
          <li>
            <img src={`${process.env.PUBLIC_URL}/images/google_login.png`} alt="" />
          </li>
        </ul>
      </form>

      {/* 구현 프로세스 설명 */}
      <div className='explanation'>
        <p>카카오 로그인 버튼 url : http://developers.kakao.com/tool/resource/login</p>
        <p>네이버 로그인 버튼 url : http://developers.naver.com/docs/login/bi/bi.md</p>
        <p>구글 로그인 버튼 url : http://developers.google.com/identity/branding-guidelines</p>

        <h3>프론트엔드(React)에서 처리</h3>
        <p>1. 로그인 폼 양식을 작성하고, '회원가입'을 클릭하면 회원가입 페이지(register/join2)로 이동</p>
        <p>2. 회원가입시 '아이디(username)' , '비밀번호(password)','전화번호(tel)','이메일(email) 주소'를 입력하여 '회원가입'을 할수 있도록 한다.</p>
        <p>3. 사용자가 '아이디','패스워드',를 입력하여'로그인'버튼 클릭 시 서버측에 '인증요청'하여 로그인 처리하기</p>

        <h3>백엔드(Backend = nodejs+express)에서 처리</h3>
        <ul>
          <li>1. 회원가입 폼에서 사용자가 입력한 username,password,tel,email 주소값을 받아서 검사하고, 이상 없으면 db에 입력하여 '가입완료'처리를 합니다.</li>
          <li>2. 로그인 폼에서 사용자가 입력한 username,password를 받아서 조회하여 일치하는지 여부에 따라 로그인 처리를 하고 'JWT토큰'을 발급합니다.</li>
          <li>3. 데이터베이스(MYSQL): 사용자 정보를 저장/조회</li>
          <li>4. 보안 : 비밀번호는 bycrypt로 암호화, JWT로 인증을 유지합니다.</li>
        </ul>

        <h3>용어 설명</h3>
        <ul>
          <li>- express :웹 서버 프레임워크</li>
          <li>- cors : 크로스 도메인 요청을 허용</li>
          <li>- mysql :  MYSQL 데이터베이스 연결을 위한 라이브러리(npm i mysql)</li>
          <li>- bcrypt : 사용자가 입력한 패스워드를 해시 처리(npm i bcrypt)</li>
          <li>- jsonwebtoken : JWT 토큰 생성 및 검증(npm i jsonwebtoken)</li>
          <li>- app : EXpress 앱 객체 생성</li>
          <li>- port : 서버가 열릴 포트 번호(통화하기 위한 상대방 전화번호와 같다.)</li>
          <li>- SECRET_KEY : JWT 서병 시 사용할 비밀 키</li>
          <li>- express.json(): JSON형식의 요청 본문을 파싱</li>
          <li>bycypt.compare : 사용자가 입력한 비밀번호와 DB 비밀번호를 비교할 때</li>
          <li></li>
        </ul>
        <br />
        <br />
        <h3>users2 테이블 설계</h3>
        <p>
          CREATE TABLE users2(
          id INT PRIMARY KEY AUTO_INCREMENT,
          username VARCHAR(100) UNIQUE NOT NULL,
          password VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL,
          tel VARCHAR(255) NOT NULL,
          datetime timstamp NOT NULL DEFAULT current_timestamp,
          )
        </p>
      </div>
    </section>
  )
}

export default Login2