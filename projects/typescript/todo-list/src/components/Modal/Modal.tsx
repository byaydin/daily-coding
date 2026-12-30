import { X } from 'lucide-react';
import Button from '@components/Button/Button';
import styles from './Modal.module.css';

interface ModalProps {
  title: string;
  children?: React.ReactNode;
  onClose?: () => void;
}

function Modal({ title, children, onClose }: ModalProps) {
  return (
    <>
      <div onClick={onClose} className={styles.overlay}>
        <section
          onClick={(event) => event.stopPropagation()}
          className={styles.modal}
        >
          <div className={styles.header}>
            <h2>{title}</h2>
            <Button
              onClick={onClose}
              className={styles.closeButton}
              variant='ghost'
              size='sm'
            >
              <X />
            </Button>
          </div>
          <div className={styles.content}>{children}</div>
        </section>
      </div>
    </>
  );
}

export default Modal;
