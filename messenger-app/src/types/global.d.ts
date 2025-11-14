// CSS模块类型声明
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

// 普通CSS文件类型声明
declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

// 图片资源类型声明
declare module '*.png' {
  const value: string;
  export default value;
}

declare module '*.jpg' {
  const value: string;
  export default value;
}

declare module '*.svg' {
  const value: string;
  export default value;
}