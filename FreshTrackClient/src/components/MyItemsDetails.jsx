import React, { useState } from 'react';
import Modal from 'react-modal';
// import UpdateFormModal from './UpdateFormModal'; // এটাকে তোমাকে আলাদা বানাতে হবে
import UpdateDetails from '../components/UpdateDetails';
Modal.setAppElement('#root');

const MyItemsDetails = ({ singleItem, index, handleDelate, updateItemInState }) => {
    const { _id, foodTitle, category, quantity, expiryDate } = singleItem;
    const [modalIsOpen, setModalIsOpen] = useState(false);

    const openModal = () => setModalIsOpen(true);
    const closeModal = () => setModalIsOpen(false);

    return (
        <>
            <tr className="text-center *:border *:px-4 *:py-2">
                <td>{index + 1}</td>
                <td>{foodTitle}</td>
                <td>{category}</td>
                <td>{quantity}</td>
                <td>{new Date(expiryDate).toLocaleDateString()}</td>
                <td>
                    <button onClick={openModal} className="btn btn-primary btn-sm text-black">Update</button>
                </td>
                <td>
                    <button onClick={() => handleDelate(_id)} className="btn btn-error btn-sm">Delete</button>
                </td>
            </tr>

            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                contentLabel="Update Modal"
                style={{
                    content: {
                        top: '50%',
                        left: '50%',
                        right: 'auto',
                        bottom: 'auto',
                        transform: 'translate(-50%, -50%)',
                        padding: '0',
                        border: 'none',
                        maxWidth: '600px',
                        width: '95%',
                        borderRadius: '12px',
                        boxShadow: '0 0 30px rgba(0,0,0,0.2)'
                    }
                }}
            >
                {/* <UpdateD item={singleItem} onClose={closeModal} /> */}
                <UpdateDetails
                    item={singleItem}
                    onClose={closeModal}
                    updateItemInState={updateItemInState}></UpdateDetails>
            </Modal>
        </>
    );
};

export default MyItemsDetails;

