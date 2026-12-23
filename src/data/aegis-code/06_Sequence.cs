                var message=JsonUtility.FromJson<Packet>(line);
                if(!awaiting || message==null || message.protocol!=2 || message.seq!=++sequence)
                    throw new InvalidDataException("Invalid worker protocol or sequence");
                awaiting=false;
                return message;
