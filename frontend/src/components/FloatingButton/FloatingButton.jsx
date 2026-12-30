import "./FloatingButton.css";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import AddBookDialog from "../AddBookDialog/AddBookDialog";

function FloatingButton() {
  const dialogRef = useRef(null);
  const navigate = useNavigate();

  return (
    <>
      {/* 点击加号直接打开弹窗，取消时留在当前页面。 */}
      <button type="button" className="floating-button" aria-label="Add book" title="Add book"
        onClick={() => dialogRef.current.showModal()}>
        +
      </button>
      {/* 保存成功后才进入书架。 */}
      <AddBookDialog dialogRef={dialogRef} onSaved={() => navigate("/library")} />
    </>
  );
}

export default FloatingButton;
