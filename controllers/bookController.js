const books = require("../model/bookModel");
const stripe = require("stripe")(process.env.STRIPEKEY);


exports.addBookController = async (req, res) => {
    // console.log("Inside addBook controller");
    // console.log(req.body);
    // console.log(req.files);
    const { title, author, noOfPages, imageUrl, price, dPrice, abstract, publisher, language, isbn, category } = req.body;
    const uploadImg = [];
    req.files.map(item => uploadImg.push(item.filename));
    // console.log(req.files);
    const userName = req.payload;

    try {
        const existingBook = await books.findOne({ title, userName });
        if (existingBook) {
            res.status(401).json("You already have a book by that name");
        } else {
            const newBook = new books({ title, author, noOfPages, imageUrl, price, dPrice, abstract, publisher, language, isbn, category, uploadImg, userName });
            await newBook.save();
            res.status(200).json("New Book Added");
        }
    } catch (err) {
        res.status(500).json(err);
    }
}

exports.getHomeBookController = async (req, res) => {
    try {
        const allHomeBooks = await books.find().sort({ _id: -1 }).limit(4);
        res.status(200).json(allHomeBooks);
    } catch (err) {
        res.status(500).json(err);
    }
}

exports.getAllBookController = async (req, res) => {
    const { search } = req.query;
    const userName = req.payload;


    try {
        const query = {
            title: {
                $regex: search, $options: "i"
            },
            userName: {
                $ne: userName
            }
        }
        // console.log(userName);

        const allHomeBooks = await books.find(query);
        // console.log(allHomeBooks);

        res.status(200).json(allHomeBooks);
    } catch (err) {
        res.status(500).json(err);
    }
}

exports.getOneBookController = async (req, res) => {
    const { id } = req.params;
    try {
        const oneBook = await books.findOne({ _id: id });
        res.status(200).json(oneBook);
    } catch (err) {
        res.status(500).json(err);
    }
}



/* Admin */

//get all books
exports.getAllBooksAdminController = async (req, res) => {
    try {
        const allBook = await books.find();
        res.status(200).json(allBook);
    } catch (err) {
        res.status(500).json(err);
    }
}

// approve books
exports.approveBookController = async (req, res) => {
    const { title, author, noOfPages, imageUrl, price, dPrice, abstract, publisher, language, isbn, category, status, userName, _id, bought, uploadImg } = req.body;
    try {
        const existingBook = await books.findByIdAndUpdate({ _id }, { _id, title, author, noOfPages, imageUrl, price, dPrice, abstract, publisher, language, isbn, category, uploadImg, status: "approved", userName, bought }, { new: true });
        res.status(200).json(existingBook);
    } catch (err) {
        res.status(500).json(err);
    }
}
// get all books added by user
exports.getAllSoldBookController = async (req, res) => {


    const userName = req.payload;

    try {

        const allBooks = await books.find({ userName });
        res.status(200).json(allBooks);
    } catch (err) {
        res.status(500).json(err);
    }
}
// get all books bought by user
exports.getAllBoughtBooksController = async (req, res) => {
    const userName = req.payload;
    try {
        const allBooks = await books.find({ bought: userName });
        res.status(200).json(allBooks);
    } catch (err) {
        res.status(500).json(err);
    }
}
// delete profile books
exports.deleteProfileBookController = async (req, res) => {
    const { id } = req.params;
    try {
        const book = await books.findByIdAndDelete(id);
        res.status(200).json(book);
    } catch (err) {
        res.status(500).json(err);
    }
}
// make payment updations
exports.makePaymentController = async (req, res) => {
    const bought = req.payload;
    try {
        const book = await books.findByIdAndUpdate(req.body._id, { bought, status: "sold" }, { new: true });

        const line_item = [{
            price_data: {
                currency: "usd",
                product_data: {
                    name: book.title,
                    description: `${book.author} | ${book.publisher}`,
                    images: [book.imageUrl],
                    metadata: {
                        title: book.title,
                        author: book.author,
                        noOfPages: `${book.noOfPages}`,
                        imageUrl: book.imageUrl,
                        price: `${book.price}`,
                        dPrice: `${book.dPrice}`,
                        abstract: book.abstract.slice(0, 20),
                        publisher: book.publisher,
                        language: book.language,
                        isbn: book.isbn,
                        category: book.category,
                        // uploadImg: book.uploadImg,
                        status: book.status,
                        userName: book.userName,
                        bought: book.bought
                    }
                },
                unit_amount: Math.round(book.dPrice * 100)
            },
            quantity: 1
        }];
        /* create a stripe checkout */
        const stripe = require('stripe')(process.env.STRIPEKEY);
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items: line_item,          // details of product that is purchased
            mode: "payment",
            success_url: "https://book-store-frontend-apa7.vercel.app/payment-success",
            cancel_url: "https://book-store-frontend-apa7.vercel.app/payment-error"       // on payment failure
        });
        // console.log(session);
        res.status(200).json({ url: session.url });
    } catch (err) {
        res.status(500).json(err);
    }
}



