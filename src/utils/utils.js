export const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return `${date.getFullYear().toString().substring(2)}.${(date.getMonth() + 1)
      .toString()
      .padStart(2, '0')}.${date.getDate().toString().padStart(2, '0')}`;
  };
  
  export const formatDetailDate = (dateStr) => {
    const date = new Date(dateStr);
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 ${date.getHours()}:00 경`;
  };
  
  export const getImageUrl = (imagePath) => {
    return `https://your-server.com${imagePath}`;
  };
  