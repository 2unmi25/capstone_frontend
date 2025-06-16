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
      const response = await fetch(`http://localhost:8081/api/items/${id}`);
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
    const response = await fetch(`http://localhost:8081/api/items/list/FOUND_ITEM?page=${page}&size=${size}`, {
      credentials: 'include',
    });
    if (!response.ok) throw new Error('데이터를 불러오는 데 실패했습니다.');
    return await response.json();
  };
  

export const searchFoundItems = async (filters) => {
  const { startDate, endDate, place, category, keyword, page = 0, size = 10 } = filters;
  const params = new URLSearchParams();

  // 값이 있을 때만 파라미터 추가 (빈 값은 전송 X)
  if (startDate) params.append("startDate", startDate);
  if (endDate) params.append("endDate", endDate);
  if (place) params.append("place", place);
  if (category) params.append("category", category);
  if (keyword) params.append("keyword", keyword);
  params.append("page", page);
  params.append("size", size);

  const response = await fetch(`http://localhost:8081/api/items/list/FOUND_ITEM?${params.toString()}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('검색 결과를 가져오는 데 실패했습니다.');
  return await response.json();
};

  // 분실물 목록 조회
export const fetchLostItems = async (page = 0, size = 10) => {
  const response = await fetch(`http://localhost:8081/api/items/list/LOST_ITEM?page=${page}&size=${size}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('데이터를 불러오는 데 실패했습니다.');
  return await response.json();
};

// 게시글(분실물) 리스트 조회
export const fetchPosts = async (params = {}) => {
  const hasSearch =
    params.categoryId ||
    params.placeId ||
    params.keyword ||
    params.startDate ||
    params.endDate;
  const baseUrl = hasSearch
    ? 'http://localhost:8081/api/v1/posts/search'
    : 'http://localhost:8081/api/v1/posts';
  const query = new URLSearchParams(params).toString();
  const response = await fetch(`${baseUrl}?${query}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('게시글을 불러오지 못했습니다.');
  return await response.json();
};




// 분실물 추가 (이미지 포함)
export const addLostItem = async (newLostItem) => {
  const formData = new FormData();
  formData.append("image", newLostItem.image);
  formData.append("location", newLostItem.location);
  formData.append("date", newLostItem.date);

  const response = await fetch("http://localhost:8081/api/items/register", {
    method: "POST",
    body: formData,
    credentials: 'include', // ★ 추가 (인증이 필요한 경우)
  });
  if (!response.ok) throw new Error("분실물 추가에 실패했습니다.");
  return await response.json();
};


// 게시글 작성
export const createLostPost = async (postData) => {
  const response = await fetch("http://localhost:8081/api/v1/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(postData),
    credentials: 'include', // ★ 추가 (인증이 필요한 경우)
  });
  if (!response.ok) throw new Error("게시글 작성에 실패했습니다.");
  return await response.json();
};


// 게시글 상세 조회
export const fetchLostPostById = async (id) => {
  const response = await fetch(`http://localhost:8081/api/v1/posts/${id}`);
  if (!response.ok) throw new Error('게시글을 불러오는 데 실패했습니다.');
  return await response.json();
};

// 아이템 정보 조회
export const fetchItemById = async (itemId) => {
  const response = await fetch(`http://localhost:8081/api/items/${itemId}`);
  if (!response.ok) throw new Error('아이템 정보를 불러오는 데 실패했습니다.');
  return await response.json();
};


// FAQ
export const fetchFaqs = async (type) => {
  const response = await fetch(`http://localhost:8081/api/v1/faqs?type=${type}`);
  if (!response.ok) throw new Error('FAQ 데이터를 불러오는 데 실패했습니다.');
  return await response.json();
};

export const fetchAllFaqs = async () => {
  const response = await fetch(`http://localhost:8081/api/v1/faqs`);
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


//내 분실물
export const fetchMyLostItems = async (page = 0, size = 20) => {
  const response = await fetch(`http://localhost:8081/api/v1/users/items?page=${page}&size=${size}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('내 분실물 목록을 불러오지 못했습니다.');
  return await response.json(); // List<LostItem>
};

//내가 문의한 내역
export const fetchMyInquiries = async (page = 0, size = 10) => {
  const response = await fetch(`http://localhost:8081/api/v1/users/inquiries?page=${page}&size=${size}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('내 문의 내역을 불러오지 못했습니다.');
  return await response.json(); // Page<InquiryResponse>
};

// 이미지 업로드
export const uploadLostItemImage = async (file) => {
  const formData = new FormData();
  formData.append("multipartFiles", file);

  const response = await fetch("http://localhost:8081/api/images/upload", {
    method: "POST",
    body: formData,
    credentials: 'include',
  });
  if (!response.ok) throw new Error("이미지 업로드 실패");
  return await response.json();

};

// 분실물 등록
export const registerLostItem = async (itemData) => {
  const response = await fetch("http://localhost:8081/api/items/lost/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(itemData),
    credentials: 'include',
  });
  if (!response.ok) throw new Error("분실물 등록 실패");
  return await response.json();
};

// 이미지-분실물 연결
export const registerLostItemImage = async (itemId, imagePaths) => {
  const response = await fetch("http://localhost:8081/api/images/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      itemId,
      paths: imagePaths,
    }),
    credentials: 'include',
  });
  if (!response.ok) throw new Error("이미지 정보 등록 실패");
  return await response.json();
};

// 1대1 문의
export const submitInquiry = async (payload) => {
  const response = await fetch('http://localhost:8081/api/v1/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error('문의 등록에 실패했습니다.');
  return await response.json();
};

//1대1문의 상세
export const fetchQnaDetail = async () => {
  const response = await fetch(`http://localhost:8081/api/v1/users/inquiries`, {
    credentials: 'include'
  });
  if (!response.ok) throw new Error('문의 상세 조회 실패');
  return await response.json();
};


// 포스트 삭제
export async function deleteLostPostById(id) {
  const response = await fetch(`http://localhost:8081/api/v1/posts/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok) throw new Error('삭제에 실패했습니다.');
  if (response.status === 204) return;
  return await response.json();
}

//포스트 수정
export async function updateLostPost(id, data) {
  const response = await fetch(`http://localhost:8081/api/v1/posts/update/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(data)
  });
  if (!response.ok) throw new Error('수정에 실패했습니다.');
  return await response.json();
}

// 댓글 목록 조회
export async function fetchCommentsByPostId(postId, page = 0, size = 10) {
  const response = await fetch(
    `http://localhost:8081/api/v1/posts/${postId}/comments?page=${page}&size=${size}`,
    {
      credentials: 'include',
    }
  );
  if (!response.ok) throw new Error('댓글 불러오기 실패');
  return await response.json();
}

// 댓글 등록
export async function addCommentToPost(comment) {
  const response = await fetch(`http://localhost:8081/api/v1/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(comment),
  });
  if (!response.ok) throw new Error('댓글 등록 실패');
  return await response.json();
}

// 내 분실물 상세 조회
export const fetchMyLostItemDetails = async (id) => {
  const response = await fetch(`http://localhost:8081/api/items/${id}`, {
    credentials: 'include',
  });
  if (!response.ok) throw new Error('내 분실물 상세 정보를 불러오지 못했습니다.');
  return await response.json();
};

// 장소 목록
export const fetchPlaces = async () => {
  const response = await fetch('http://localhost:8081/api/places');
  if (!response.ok) throw new Error('장소 목록 불러오기 실패');
  return response.json();
};

// 카테고리 목록
export const fetchCategories = async () => {
  const response = await fetch('http://localhost:8081/api/categories');
  if (!response.ok) throw new Error('카테고리 목록 불러오기 실패');
  return response.json();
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

// 내 매칭된 아이템들
export const fetchMatchingItems = async (id) => {
  const response = await fetch(`http://localhost:8081/api/matching/${id}`, {
    credentials: 'include'
  });
  if (!response.ok) throw new Error('매칭 목록을 불러오는 중 오류가 발생했습니다.');
  const data = await response.json();
  return data;
};

//유저 정보 페치
export const fetchUserName = async () => {
  const response = await fetch(`http://localhost:8081/api/v1/users/check-name`, {
    credentials: 'include', // 인증 필요 시
  });
  if (!response.ok) throw new Error('사용자 정보를 불러오는 데 실패했습니다.');
  return await response.text(); 
};

// qrCode 생성 API
export const createQrCode = async ({ itemId, lockerId }) => {
  const response = await fetch('http://localhost:8081/api/qr', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ itemId, lockerId })
  });
  if (!response.ok) throw new Error('QR코드 생성 실패');
  return await response.blob(); // QR 이미지는 blob으로 받는다고 가정
};

//알림림
export async function fetchHasNotifications() {
  const response = await fetch('http://localhost:8081/api/notify/has-notifications', {
    method: 'GET',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json'
    }
  });
  if (!response.ok) throw new Error('알림 상태를 불러오지 못했습니다.');
  const data = await response.json();
  return data.hasNotifications; // 서버에서 { hasNotifications: true/false } 형태로 응답한다고 가정
}

export const addFoundItem = async (formData) => {
  const res = await fetch('http://localhost:8081/api/items/found/register', {
    method: 'POST',
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
    credentials: 'include',
  });

  if (!res.ok) throw new Error('습득물 등록에 실패했습니다.');
  return await res.json();
};