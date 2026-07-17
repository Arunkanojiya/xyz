import React, { useEffect, useState } from 'react';
import { FaPen } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { axiosInstance } from '../axiosInstance';

const Home = () => {
  const inputClass = 'w-full border border-gray-300 rounded-sm outline-none h-8 px-2 text-gray-800';

  const fields = [
    { label: 'Book Name', name: 'BookName', type: 'text', placeholder: 'Book Name' },
    { label: 'Book Title', name: 'BookTitle', type: 'text', placeholder: 'Book Title' },
    { label: 'Author', name: 'Author', type: 'text', placeholder: 'Author' },
    { label: 'Selling Price', name: 'SellingPrice', type: 'text', placeholder: 'Selling Price' },
    { label: 'Publish Date', name: 'PublishDate', type: 'date', placeholder: 'Publish Date' }
  ];

  const [bookForm, setBookForm] = useState({
    BookName: "",
    BookTitle: "",
    Author: "",
    SellingPrice: "",
    PublishDate: ""
  });

  const [bookList, setBookList] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setBookForm({ ...bookForm, [name]: value });
  };

  const handleSubmit = async () => {
    try {
      const { BookName, BookTitle, Author, SellingPrice, PublishDate } = bookForm;

      if (!BookName || !BookTitle || !Author || !SellingPrice || !PublishDate) {
        alert("Please fill all fields");
        return;
      }

      if (editId) {
        // Update
        const { data } = await axiosInstance.put(`/updatebook/${editId}`, bookForm);
        if (data?.success) {
          alert(data?.message);
        }
      } else {
        // Add
        const { data } = await axiosInstance.post('/addbook', bookForm);
        if (data?.success) {
          alert(data?.message);
        }
      }

      // Reset form
      setBookForm({
        BookName: "",
        BookTitle: "",
        Author: "",
        SellingPrice: "",
        PublishDate: ""
      });
      setEditId(null);
      getAllBookList();

    } catch (error) {
      console.log(error);
    }
  };

  const getAllBookList = async () => {
    try {
      const { data } = await axiosInstance.get("/booklist");
      setBookList(data?.book);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const { data } = await axiosInstance.delete(`/deletebook/${id}`);
      if (data?.success) {
        alert(data?.message);
        getAllBookList();
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleEdit = (book) => {
    setEditId(book._id);
    setBookForm({
      BookName: book.BookName,
      BookTitle: book.BookTitle,
      Author: book.Author,
      SellingPrice: book.SellingPrice,
      PublishDate: book.PublishDate?.split("T")[0],
    });
  };

  useEffect(() => {
    getAllBookList();
  }, []);

  return (
    <div className="w-full px-5 min-h-[calc(100vh-60px)] mt-2">
      <div className="grid grid-cols-5 gap-3">
        {fields.map((field, index) => (
          <div key={index} className="flex flex-col gap-1">
            <label className="text-sm text-gray-700">{field.label}</label>
            <input
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              className={inputClass}
              value={bookForm[field.name]}
              onChange={handleFormChange}
            />
          </div>
        ))}
      </div>

      <div className='w-full flex justify-end'>
        <button
          className='bg-gray-700 text-white h-9 w-22 rounded-md cursor-pointer mt-4 px-4'
          onClick={handleSubmit}
        >
          {editId ? "Update" : "Submit"}
        </button>
      </div>

      <div className='w-full mt-10'>
        <table className='table w-full bg-white divide-y divide-gray-200'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Book Name</th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Book Title</th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Author</th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Selling Price</th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Publish Date</th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>Action</th>
            </tr>
          </thead>
          <tbody className='bg-white divide-y divide-gray-200'>
            {bookList.map((book) => (
              <tr className='hover:bg-gray-200' key={book._id}>
                <td className='px-6 py-3 whitespace-nowrap'>{book.BookName}</td>
                <td className='px-6 py-3 whitespace-nowrap'>{book.BookTitle}</td>
                <td className='px-6 py-3 whitespace-nowrap'>{book.Author}</td>
                <td className='px-6 py-3 whitespace-nowrap'>{book.SellingPrice}</td>
                <td className='px-6 py-3 whitespace-nowrap'>{book.PublishDate?.split("T")[0]}</td>
                <td className='px-6 py-3 whitespace-nowrap flex gap-3'>
                  <button
                    className='text-green-400 hover:text-green-700 cursor-pointer'
                    onClick={() => handleEdit(book)}
                  >
                    <FaPen />
                  </button>
                  <button
                    className='text-red-400 hover:text-red-600 cursor-pointer'
                    onClick={() => handleDelete(book._id)}
                  >
                    <MdDelete />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Home;
