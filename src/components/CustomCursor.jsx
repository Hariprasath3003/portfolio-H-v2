import { useEffect, useState } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [hidden, setHidden] = useState(false);
    const [click, setClick] = useState(false);
    const [linkHover, setLinkHover] = useState(false);

    useEffect(() => {
        const addEventListeners = () => {
            document.addEventListener("mousemove", onMouseMove);
            document.addEventListener("mouseenter", onMouseEnter);
            document.addEventListener("mouseleave", onMouseLeave);
            document.addEventListener("mousedown", onMouseDown);
            document.addEventListener("mouseup", onMouseUp);
        };

        const removeEventListeners = () => {
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseenter", onMouseEnter);
            document.removeEventListener("mouseleave", onMouseLeave);
            document.removeEventListener("mousedown", onMouseDown);
            document.removeEventListener("mouseup", onMouseUp);
        };

        const onMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        const onMouseEnter = () => {
            setHidden(false);
        };

        const onMouseLeave = () => {
            setHidden(true);
        };

        const onMouseDown = () => {
            setClick(true);
        };

        const onMouseUp = () => {
            setClick(false);
        };

        const handleLinkHoverEvents = () => {
            document.querySelectorAll("a, button, .clickable, input, textarea").forEach((el) => {
                el.addEventListener("mouseover", () => setLinkHover(true));
                el.addEventListener("mouseout", () => setLinkHover(false));
            });
        };

        addEventListeners();
        handleLinkHoverEvents();
        return () => removeEventListeners();
    }, []);

    const cursorClasses = `cursor-dot ${hidden ? "cursor--hidden" : ""} ${click ? "cursor--clicked" : ""} ${linkHover ? "cursor--link-hover" : ""}`;
    const cursorOutlineClasses = `cursor-outline ${hidden ? "cursor--hidden" : ""} ${click ? "cursor--clicked" : ""} ${linkHover ? "cursor--link-hover" : ""}`;

    return (
        <>
            <div
                className={cursorOutlineClasses}
                style={{ left: `${position.x}px`, top: `${position.y}px` }}
            />
            <div
                className={cursorClasses}
                style={{ left: `${position.x}px`, top: `${position.y}px` }}
            />
        </>
    );
};

export default CustomCursor;
