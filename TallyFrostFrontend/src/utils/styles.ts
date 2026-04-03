const MODAL_CLOSE_BUTTON_STYLE: string =
`
    --p-button-primary-color: var(--text-muted);
    --p-button-primary-background: none;
    --p-button-primary-border-color: none;

    --p-button-primary-hover-color: var(--primary-text);
    --p-button-primary-hover-background: none;
    --p-button-primary-hover-border-color: none;

    --p-button-primary-active-color: var(--primary-text);
    --p-button-primary-active-background: none;
    --p-button-primary-active-border-color: none;

    --p-button-primary-focus-ring-color: var(--primary-text);
`;

export const MODAL_CLOSE_BUTTON_PROPS =
{
    rounded: true,
    autoFocus: false,
    style: MODAL_CLOSE_BUTTON_STYLE
}
