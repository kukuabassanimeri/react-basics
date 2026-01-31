const data = [
    {
        id: '1',
        title: 'Blossom of Savannah',
        Author: 'Hr Ole Kulet',
    },

    {
        id: '2',
        title: 'A dolls House',
        Author: 'Henry Ibsen',
    },

    {
        id: '3',
        title: 'Kigogo',
        Author: 'Pauline Kea',
    },
];

function SimpleList(){ //* functional stateless component.
    const novels = data.map(book => { //* Using map() method to transform data in js. map() loops over every data in element and returns a new array.

        const bookItems = `${book.title} - ${book.Author}`;
        return <li key={book.id}>{bookItems}</li>;
    });

    return (
        <div>
            <ul>
                {novels}
            </ul>
            
        </div>
    );
};

export default SimpleList;
