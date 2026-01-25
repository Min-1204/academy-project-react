import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

// 일반 사용자 URL 체크
export const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, isInitialized } = useSelector((state) => state.authSlice);

  // 로딩상태 체크
  if (!isInitialized) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div>인증 확인 중 . . . </div>
      </div>
    );
  }

  // 로그인상태 체크
  if (!isLoggedIn) {
    alert("로그인이 필요합니다");
    return <Navigate to="/login" replace />;
  }

  return children;
};

// 관리자 URL 체크

export const ProtectedAdminRoute = ({
  children,
  requiredRoles = ["ADMIN", "MANAGER"],
}) => {
  const { user, isLoggedIn, isInitialized } = useSelector(
    (state) => state.authSlice,
  );

  if (!isInitialized) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div>인증 확인 중. . . .</div>
      </div>
    );
  }

  // 로그인상태 체크
  if (!isLoggedIn) {
    alert("로그인이 필요합니다");
    return <Navigate to="/login" replace />;
  }

  // 권한체크
  if (!requiredRoles.includes(user?.userRole)) {
    alert("접근 권한이 없습니다.");
    return <Navigate to="/" replace />;
  }

  return children;
};
