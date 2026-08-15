import { useEffect } from 'react';
import styles from './TrailerModal.module.scss';

type TrailerModalProps = {
    isOpen: boolean;
    onClose: () => void;
    trailerUrl?: string;
    trailerYoutubeId?: string;
}

const TrailerModal = ({ isOpen, onClose, trailerUrl, trailerYoutubeId }: TrailerModalProps) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const getEmbedUrl = () => {
        if (trailerYoutubeId) {
            return `https://www.youtube.com/embed/${trailerYoutubeId}`;
        }
        if (trailerUrl) {
            const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
            const match = trailerUrl.match(youtubeRegex);
            if (match && match[1]) {
                return `https://www.youtube.com/embed/${match[1]}`;
            }
            return trailerUrl;
        }
        return null;
    };

    const embedUrl = getEmbedUrl();

    if (!embedUrl) {
        return null;
    }

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeButton} onClick={onClose}>
                    <img src="/close_modal.svg" alt=""/>
                </button>
                <div className={styles.videoContainer}>
                    <iframe
                        src={embedUrl}
                        title="Trailer"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className={styles.iframe}
                    />
                </div>
            </div>
        </div>
    );
};

export default TrailerModal;
