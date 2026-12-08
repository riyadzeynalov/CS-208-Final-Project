# CS208 Full Stack Final Project - Downtown Donuts

## Documentation

A website prototype for a family-owned donut and coffee shop. It includes the following pages:
- Home
- Menu
- About
- Comments

## Setup Instruction 
1. Clone this repository and open it GitHub Codespaces (or other similar editor)
2. Install MariaDB by following the instructions in docs/example_project.md 
3. Create the comments table in your local MariaDB database by running the included SQL script:
    
        sudo mysql -u root -p < setup_scripts/create_comments_table.sql

4. Install node and its dependancies, and start the server: 

        npm install
        npm start

5. Open Port 3000 in your browser by following the link for forwarded address under the "Ports" menu. 

## Design

- Design decisions and principles for this prototype are based on the provided brand guideliness and customer's wishes. 
- The CSS was written from scratch without relying on any existing frameworks, as per project instructions. 
- The design is simple as an initial prototype and can be extended further, if requested/needed. 

## Edge Cases

- Whitespace only and no text comments: the form showed a validation error and the list remained the same. The text is also trimmed.
- 10,000 character limit: tested by sending a direct API request in the terminal and the server returned an error "400 Bad Request". 
- Rapid double click "Post Comment": Only one comment was posted even with a double click submit "post comment" button. 

## Challenges and Learnings

I ran into multiple issues with my code including errors with my setup scripts. I had to troubleshoot a few MariaDB connections errors. 
In one of my versions, the menu section streched all the way to the edge of the screen because I did not have a styled container. I added max width, centered width 
container to fix the issue. 

## Citations 

- CS 208 starter repo and its setup instructions for the server. 
- Course provided Downtown Donuts brand guideliness and the PDF menu. 
- Google fonts database to import Montserrat font. 
- AI for design ideas, mockups, troubleshooting errors and code examples. 