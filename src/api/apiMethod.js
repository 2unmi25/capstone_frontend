   // 회원가입

   export const registerUser = async (userData) => {
    const response = await fetch('http://localhost:8081/api/v1/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
  
    if (!response.ok) {
      throw new Error('회원가입에 실패했습니다.');
    }
    return await response.json();
  };

// 회원 정보 수정
  export const updateUserInfo = async (userData) => {
    const response = await fetch('http://localhost:8081/api/v1/users/update', {
      method: 'PATCH',
      headers: { 
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: userData.name,          // 이름만 전송
        phone: userData.phone  // 전화번호만 전송
      }),
      credentials: 'include'
    });
  
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || '회원정보 수정 실패');
    }
    
    return await response.json();
  };

 // 로그인

 export const loginUser = async (loginData) => {
  const response = await fetch('http://localhost:8081/api/v1/users/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(loginData),
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error('아이디 또는 비밀번호가 잘못되었습니다.');
  }
  return await response.json();
};

// 로그아웃
export const logout = async () => {
  try {
    const response = await fetch('http://localhost:8081/api/v1/users/logout', {
      method: 'POST',
      credentials: 'include', // ★ 추가
    });
    return response.ok;
  } catch (error) {
    console.error('로그아웃 실패:', error);
    throw error;
  }
};

//회원 탈퇴
export const deleteUser = async (userId) => {
  const response = await fetch(`http://localhost:8081/api/v1/users/${userId}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok) throw new Error('회원 탈퇴에 실패했습니다.');
  return response;
};
  
  // 습득물
  export const fetchFoundItemDetails = async (id) => {
    try {
      const response = await fetch(`http://localhost:8081/api/v1/items/${id}`);
      if (!response.ok) {
        throw new Error('데이터를 불러오는 데 실패했습니다.');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching found item details:', error);
      throw error;
    }
  };

  export const fetchFoundItems = async (page = 0, size = 10) => {
    const response = await fetch(`http://localhost:8081/api/v1/items/list/FOUND_ITEM?page=${page}&size=${size}`, {
      credentials: 'include',
    });
    if (!response.ok) throw new Error('데이터를 불러오는 데 실패했습니다.');
    return await response.json();
  };
  
  export const searchFoundItems = async (filters) => {
    const { startDate, endDate, location, category, keyword, page = 0, size = 10 } = filters;
    const params = new URLSearchParams({
      startDate, endDate, place: location, category, keyword, page, size
    });
    const response = await fetch(`http://localhost:8081/api/v1/items/list/FOUND_ITEM?${params.toString()}`, {
      credentials: 'include',
    });
    if (!response.ok) throw new Error('검색 결과를 가져오는 데 실패했습니다.');
    return await response.json();
  };
  


  // 분실물 목록 조회
export const fetchLostItems = async (page = 0, size = 10) => {
  const response = await fetch(`http://localhost:8081/api/v1/items/list/LOST_ITEM?page=${page}&size=${size}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('데이터를 불러오는 데 실패했습니다.');
  return await response.json();
};

// 검색
export const searchLostItems = async (filters) => {
  const { startDate, endDate, location, category, keyword, page = 0, size = 10 } = filters;
  const params = new URLSearchParams({
    startDate, endDate, location, category, keyword, page, size
  });
  const response = await fetch(`http://localhost:8081/api/v1/items/list/LOST_ITEM?${params.toString()}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('검색 결과를 가져오는 데 실패했습니다.');
  return await response.json();
};


// 분실물 추가 (이미지 포함)
export const addLostItem = async (newLostItem) => {
  const formData = new FormData();
  formData.append("image", newLostItem.image);
  formData.append("location", newLostItem.location);
  formData.append("date", newLostItem.date);

  const response = await fetch("https://your-server.com/api/lost-items", {
    method: "POST",
    body: formData,
    credentials: 'include', // ★ 추가 (인증이 필요한 경우)
  });
  if (!response.ok) throw new Error("분실물 추가에 실패했습니다.");
  return await response.json();
};


// 게시글 작성
export const createLostPost = async (postData) => {
  const response = await fetch("https://your-server.com/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(postData),
    credentials: 'include', // ★ 추가 (인증이 필요한 경우)
  });
  if (!response.ok) throw new Error("게시글 작성에 실패했습니다.");
  return await response.json();
};


// 분실물 상세 조회
export const fetchLostItemDetails = async (id) => {
  const response = await fetch(`http://localhost:8081/api/v1/items/${id}`);
  if (!response.ok) throw new Error('데이터를 불러오는 데 실패했습니다.');
  return await response.json();
};

// FAQ
export const fetchFaqs = async () => {
  const response = await fetch('https://your-server.com/api/faqs');
  if (!response.ok) throw new Error('FAQ 데이터를 불러오는 데 실패했습니다.');
  return await response.json();
};

// 내가 쓴 게시글
export const fetchMyPosts = async (page = 0, size = 10) => {
  const response = await fetch(`http://localhost:8081/api/v1/users/posts?page=${page}&size=${size}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('내가 쓴 글을 불러오지 못했습니다.');
  return await response.json(); // Page<PostResponse>
};

//내가 쓴 댓글
export const fetchMyComments = async (page = 0, size = 10) => {
  const response = await fetch(`http://localhost:8081/api/v1/users/comments?page=${page}&size=${size}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('내가 쓴 댓글을 불러오지 못했습니다.');
  return await response.json(); // Page<CommentResponse>
};

//내가 문의한 내역
export const fetchMyInquiries = async (page = 0, size = 10) => {
  const response = await fetch(`http://localhost:8081/api/v1/users/inquiries?page=${page}&size=${size}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('내 문의 내역을 불러오지 못했습니다.');
  return await response.json(); // Page<InquiryResponse>
};

//내 분실물
export const fetchMyLostItems = async () => {
  const response = await fetch(`http://localhost:8081/api/v1/users/items`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('내 분실물 목록을 불러오지 못했습니다.');
  return await response.json(); // List<LostItem>
};


// 관리자 - 유저
export const getUserList = async () => {
    const response = await fetch('http://localhost:8081/api/v1/users', {
        method: "GET",
        credentials: 'include',
    });
    if (!response.ok) throw new Error('회원 목록 조회에 실패했습니다.');
    const data = await response.json();
    return data;
}

// 관리자 - FAQ
export const getFAQListByType = async (type) => {
    const response = await fetch(`http://localhost:8081/api/v1/faqs?type=${type}`, {
        method: "GET",
        credentials: 'include',
    });
    if (!response.ok) throw new Error('FAQ 목록 조회에 실패했습니다.');
    return await response.json();
};

export const deleteFAQById = async (id) => {
    const response = await fetch(`http://localhost:8081/api/v1/faqs/${id}`, {
        method: "DELETE",
        credentials: 'include',
    });
    if (!response.ok) throw new Error('FAQ 삭제에 실패했습니다.');
};

export const createFAQEntry = async (faq) => {
    const response = await fetch("http://localhost:8081/api/v1/faqs", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: 'include',
        body: JSON.stringify(faq),
    });
    if (!response.ok) throw new Error('FAQ 생성에 실패했습니다.');
    return await response.json();
};

// 관리자 - 위치
const PLACE_URL = 'http://localhost:8081/api/places';

export const getAllPlaces = async () => {
  const res = await fetch(`${PLACE_URL}`);
  if (!res.ok) throw new Error('장소 목록 조회 실패');
  return await res.json();
};

export const deletePlace = async (id) => {
  const res = await fetch(`${PLACE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('장소 삭제 실패');
  return;
};

export const registerPlace = async (place) => {
  const res = await fetch(`${PLACE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(place),
  });
  if (!res.ok) throw new Error('장소 등록 실패');
  return await res.json();
};