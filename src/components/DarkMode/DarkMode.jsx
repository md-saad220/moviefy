// import React from "react";

// import "./DarkMode.css";
// import { ReactComponent as Sun } from "../../assets/Sun.svg";
// import { ReactComponent as Moon } from "../../assets/Moon.svg";

// const DarkMode = () => {
//     return (
//         <div className='dark_mode'>
//             <input
//                 className='dark_mode_input'
//                 type='checkbox'
//                 id='darkmode-toggle'
//             />
//             <label className='dark_mode_label' htmlFor='darkmode-toggle'>
//                 <Sun />
//                 <Moon />
//             </label>
//         </div>
//     );
// };

// export default DarkMode;


// import React from "react";
// import "./DarkMode.css";
// import Sun from "../../assets/Sun.svg";
// import Moon from "../../assets/Moon.svg";

// const DarkMode = () => {
//     return (
//         <div className='dark_mode'>
//             <input
//                 className='dark_mode_input'
//                 type='checkbox'
//                 id='darkmode-toggle'
//             />
//             <label className='dark_mode_label' htmlFor='darkmode-toggle'>
//                 <img src={Sun} alt="Sun" />
//                 <img src={Moon} alt="Moon" />
//             </label>
//         </div>
//     );
// };

// export default DarkMode;


import React, { useEffect, useState } from "react";
import "./DarkMode.css";
import Sun from "../../assets/Sun.svg";
import Moon from "../../assets/Moon.svg";

const DarkMode = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className="dark_mode">
      <input
        className="dark_mode_input"
        type="checkbox"
        id="darkmode-toggle"
        checked={isDark}
        onChange={() => setIsDark(!isDark)}
      />
      <label className="dark_mode_label" htmlFor="darkmode-toggle">
        <img src={Sun} alt="Sun" />
        <img src={Moon} alt="Moon" />
      </label>
    </div>
  );
};

export default DarkMode;






