1. Producer: message sender
- Order API sends an order event to Kafka

2. Consumer: message receiver
- Email consumer receives the order message and sends an email.
- Inventory consumer receives the same message and updates stock.

3. Broker = Kafka server
- Kafka broker is the server that receives and stores messages.

4. Topic
- Category of messages

Imagine a post office with different sections:
- Orders
- Payments
- Notifications

We have Orders

5. Partition
Topic ko divide karne ka tarika

Our topic has 3 partitions. why?
To allow Kafka to distribute work and  support parallel processing

6. Offset:

Message position number inside the offset
Offset 0 → Order A
Offset 1 → Order D
Offset 2 → Order G

7. Consumer Group
Consumers ka team

Imagine we have 2 seperate departments. Both the department need to receive every order
So we create 2 different consumer groups. Both groups receives the same order independently

