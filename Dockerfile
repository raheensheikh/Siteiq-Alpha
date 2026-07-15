FROM node:22

WORKDIR /app

EXPOSE 3000

#CMD tail -f /dev/null

CMD ["npm", "run", "start", "--", "--host"]
