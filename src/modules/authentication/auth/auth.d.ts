interface SvgCaptchaInterface {
  /**
   * 验证码会话ID
   */
  captchaSessionId: string;

  /**
   * 验证码Base64字符串
   */
  captchaBase64: string;

  /**
   * 验证码文本字符串
   */
  captchaText: string;

  /**
   * 验证码过期时间
   */
  captchaExpire: number;
}

interface VerifyCaptchaRequestInterface {
  /**
   * 验证码会话ID
   */
  captchaSessionId: string;

  /**
   * 验证码字符串
   */
  captchaText: string;
}

interface VerifyCaptchaInterface {
  /**
   * 验证码是否正确
   */
  isValid: boolean;

  /**
   * 是否需要刷新验证码
   */
  needRefresh: boolean;
}

declare global {
  namespace IAuthTypes {
    export { SvgCaptchaInterface };
    export { VerifyCaptchaInterface };
    export { VerifyCaptchaRequestInterface };
  }
}

export {};
