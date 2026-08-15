import styles from './Input.module.scss';
import type { InputHTMLAttributes } from 'react';

type InputProps = {
    imgPath: string;
    invalid?: boolean;
} & InputHTMLAttributes<HTMLInputElement>;

const Input = ({imgPath, invalid, className, ...inputProps}: InputProps) => {
    const inputClassName = `${styles.input} ${invalid ? styles.inputInvalid : ''} ${className || ''}`.trim();
    const wrapperClassName = `${styles.inputWrapper} ${invalid ? styles.inputWrapperInvalid : ''}`.trim();
    const imgClassName = `${styles.inputImg} ${invalid ? styles.inputImgInvalid : ''}`.trim();
    
    return (
        <div className={wrapperClassName}>
            <img src={imgPath} alt="" className={imgClassName} />
            <input 
                {...inputProps} 
                className={inputClassName}
            />
        </div>
    );
};

export default Input;