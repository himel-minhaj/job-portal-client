import React from "react";
// const { signout } = useAuth();
// const navigate = useNavigate();
// useEffect(() => {
//   axiosInstance.interceptors.response.use(
//     (response) => {
//       return response;
//     },
//     (error) => {
//       console.log("error caught in interceptors", error);
//       if (error.status === 401 || error.status === 403) {
//         console.log("need to logout user");
//         signout()
//           .then(() => {
//             console.log("Sign-out successful.");
//             navigate("/SignIn");
//           })
//           .catch((error) => {
//             console.log(error, "An error happened.");
//           });
//       }
//       return Promise.reject(error);
//     }
//   );
// }, [navigate, signout]);

const useJobs = () => {
  return <div></div>;
};

export default useJobs;
