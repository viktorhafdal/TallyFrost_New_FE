export function setModalCloseButtonProps(onClickFunc: () => void) {
    return { 
        ...MODAL_CLOSE_BUTTON_PROPS, 
        onClick: onClickFunc 
    };
}