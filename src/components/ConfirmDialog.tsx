import type { ReactNode } from "react";
import './ConfirmDialog.css'

type Props = {
    title: string
    message: string
    confirmLabel: string
    icon?: ReactNode
    onConfirm: () => void
    onCancel: () => void
}

function ConfirmDialog({
    title,
    message,
    confirmLabel,
    icon,
    onConfirm,
    onCancel,
}: Props ) {
    return (
        <div className="dialog-backdrop" onClick={onCancel}>
            <div
                className="dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="dialog-title"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 id="dialog-title">
                    {icon}
                    {title}
                </h2>
                <p>{message}</p>
                <div className="dialog-actions">
                    <button type="button" className="dialog-cancel" onClick={onCancel}>
                        Cancel
                    </button>
                    <button type="button" className="dialog-confirm" onClick={onConfirm}>
                        {confirmLabel}
                    </button>
                </div>
            </div>           
        </div>
    )
}

export default ConfirmDialog