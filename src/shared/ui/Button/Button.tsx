import styles from './Button.module.scss';
import { type ButtonHTMLAttributes, type ReactNode } from 'react';

type ButtonProps = {
    size?: 'small' | 'large';
    fill?: 'hovered' | 'default';
    priority?: 'primary' | 'secondary';
    children?: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'>;

const Button = ({size, fill, priority, children, ...rest}: ButtonProps) => {
    const sizeClass = size === 'large' ? styles.large : size === 'small' ? styles.small : '';
    const fillClass = fill === 'hovered' ? styles.hovered : fill === 'default' ? styles.default : '';
    const priorityClass = priority === 'primary' ? styles.primary : priority === 'secondary' ? styles.secondary : '';

    const classes = [sizeClass, fillClass, priorityClass].filter(Boolean).join(' ');

    return (
        <button className={classes} {...rest}>
            {children}
        </button>
    );
};

export default Button;